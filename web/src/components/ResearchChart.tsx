import React, { useState } from 'react';

export interface ChartRow {
  label: string;
  value: number;
}

interface ChartProps {
  type: 'bar' | 'line';
  rows: ChartRow[];
  format: (value: number) => string;
  title: string;
}

const COLOR = '#2563EB';

/** Batas dan garis bantu dengan angka bulat (1, 2, 2,5, atau 5 x 10^n). */
function niceScale(values: number[]): { min: number; max: number; ticks: number[] } {
  let lo = Math.min(...values);
  let hi = Math.max(...values);
  if (lo === hi) {
    lo -= Math.abs(lo) * 0.1 || 1;
    hi += Math.abs(hi) * 0.1 || 1;
  }
  const raw = (hi - lo) / 4;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map(n => n * power).find(n => n >= raw)!;
  const min = Math.floor(lo / step) * step;
  const count = Math.round((Math.ceil(hi / step) * step - min) / step);
  const ticks = Array.from({ length: count + 1 }, (_, i) => Number((min + i * step).toPrecision(12)));
  return { min, max: ticks[count], ticks };
}

/** Angka yang paling layak ditonjolkan: nilai terakhir untuk garis, nilai tertinggi untuk batang. */
export function keyIndex(type: ChartProps['type'], rows: ChartRow[]): number {
  if (type === 'line') return rows.length - 1;
  return rows.reduce((best, r, i) => (r.value > rows[best].value ? i : best), 0);
}

/** Grafik kecil untuk kartu. Hiasan saja; judul dan angka di kartu yang dibaca. */
export function ChartThumb({ type, rows, dark = false }: Pick<ChartProps, 'type' | 'rows'> & { dark?: boolean }) {
  const values = rows.map(r => r.value);
  const isLine = type === 'line';
  const { min, max } = isLine ? niceScale(values) : { min: Math.min(0, ...values), max: Math.max(0, ...values) };
  const pct = (v: number) => ((v - min) / (max - min || 1)) * 100;
  const strong = dark ? '#FFFFFF' : COLOR;
  const key = keyIndex(type, rows);

  if (!isLine) {
    return (
      <span aria-hidden="true" className={`relative flex h-full w-full ${rows.length > 16 ? 'gap-px' : 'gap-[6%]'}`}>
        {rows.map((r, i) => (
          <span key={i} className="relative h-full min-w-0 flex-1">
            <span
              className={`absolute inset-x-0 ${r.value < 0 ? 'rounded-b-[4px]' : 'rounded-t-[4px]'}`}
              style={{
                bottom: `${Math.min(pct(0), pct(r.value))}%`,
                height: `${Math.max(Math.abs(pct(r.value) - pct(0)), 1.5)}%`,
                backgroundColor: i === key ? strong : dark ? 'rgb(255 255 255 / 0.3)' : '#AFC6F7',
              }}
            />
          </span>
        ))}
      </span>
    );
  }

  const points = rows.map((r, i) => `${(i / (rows.length - 1)) * 100},${100 - pct(r.value)}`).join(' ');
  return (
    <span aria-hidden="true" className="relative block h-full w-full">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <polygon points={`0,100 ${points} 100,100`} fill={strong} fillOpacity={dark ? 0.14 : 0.1} />
        <polyline points={points} fill="none" stroke={strong} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <span
        className={`absolute right-0 h-2.5 w-2.5 translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ${dark ? 'bg-white ring-[#0A2472]' : 'bg-[#2563EB] ring-white'}`}
        style={{ top: `${100 - pct(values[key])}%` }}
      />
    </span>
  );
}

function BarChart({ rows, format, title }: ChartProps) {
  const values = rows.map(r => r.value);
  const min = Math.min(0, ...values);
  const span = Math.max(0, ...values) - min || 1;
  const zero = (-min / span) * 100;
  return (
    <ul aria-label={title} className="space-y-4">
      {rows.map((r, i) => {
        const width = (Math.abs(r.value) / span) * 100;
        return (
          <li key={i} className="group grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)_7.5rem] items-center gap-x-4 gap-y-1 text-sm">
            <span className="text-slate-700 break-words">{r.label}</span>
            <span className="order-last col-span-2 sm:order-none sm:col-span-1 relative h-4" aria-hidden="true">
              <span
                className={`absolute inset-y-0 bg-[#2563EB] group-hover:bg-[#0A2472] transition-colors ${r.value < 0 ? 'rounded-l' : 'rounded-r'}`}
                style={{ left: `${r.value < 0 ? zero - width : zero}%`, width: `${width}%` }}
              />
              <span className="absolute -inset-y-1.5 w-px bg-slate-300" style={{ left: `${zero}%` }} />
            </span>
            <span className="text-right sm:text-left font-semibold tabular-nums text-[#0A2472]">{format(r.value)}</span>
          </li>
        );
      })}
    </ul>
  );
}

function LineChart({ rows, format, title }: ChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const { min, max, ticks } = niceScale(rows.map(r => r.value));
  const last = rows.length - 1;
  const x = (i: number) => (i / last) * 100;
  const y = (v: number) => 100 - ((v - min) / (max - min)) * 100;
  const labelCount = Math.min(rows.length, 5);
  const labelIndexes = Array.from({ length: labelCount }, (_, i) => Math.round((i * last) / (labelCount - 1)));
  const shown = active ?? last;

  const pick = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setActive(Math.min(last, Math.max(0, Math.round(((e.clientX - box.left) / box.width) * last))));
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    const move = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!move) return;
    e.preventDefault();
    setActive(Math.min(last, Math.max(0, shown + move)));
  };

  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 pt-5 text-xs text-slate-500">
      <div className="relative h-64 tabular-nums" aria-hidden="true">
        {ticks.map(t => (
          <span key={t} className="absolute right-0 -translate-y-1/2 whitespace-nowrap" style={{ top: `${y(t)}%` }}>{format(t)}</span>
        ))}
        {/* Menjaga lebar kolom, karena label di atas diposisikan absolut. */}
        {ticks.map(t => (
          <span key={t} className="block h-0 overflow-hidden whitespace-nowrap">{format(t)}</span>
        ))}
      </div>
      <div
        className="relative h-64 cursor-crosshair touch-pan-y rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        role="img"
        tabIndex={0}
        aria-label={`${title}. ${rows[shown].label}: ${format(rows[shown].value)}`}
        onPointerMove={pick}
        onPointerDown={pick}
        onPointerLeave={() => setActive(null)}
        onBlur={() => setActive(null)}
        onKeyDown={onKeyDown}
      >
        {ticks.map(t => (
          <span key={t} className="absolute inset-x-0 h-px bg-slate-200" style={{ top: `${y(t)}%` }} />
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible">
          <polyline
            points={rows.map((r, i) => `${x(i)},${y(r.value)}`).join(' ')}
            fill="none"
            stroke={COLOR}
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <polygon points={`0,100 ${rows.map((r, i) => `${x(i)},${y(r.value)}`).join(' ')} 100,100`} fill={COLOR} fillOpacity="0.08" />
        </svg>
        {active !== null && <span className="absolute inset-y-0 w-px bg-slate-400" style={{ left: `${x(active)}%` }} />}
        <span
          className="absolute w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563EB] ring-2 ring-white"
          style={{ left: `${x(shown)}%`, top: `${y(rows[shown].value)}%` }}
        />
        <span
          className={`absolute z-10 whitespace-nowrap rounded-[6px] px-2.5 py-1.5 pointer-events-none ${active === null ? 'bg-white/90 text-[#0A2472]' : 'bg-[#0A2472] text-white shadow-lg'}`}
          style={{
            left: `${x(shown)}%`,
            top: `${y(rows[shown].value)}%`,
            transform: `translate(${x(shown) > 75 ? '-100%' : x(shown) < 25 ? '0' : '-50%'}, ${active !== null && y(rows[shown].value) < 25 ? '12px' : 'calc(-100% - 12px)'})`,
          }}
        >
          <strong className="font-bold tabular-nums">{format(rows[shown].value)}</strong>
          <span className="ml-1.5 opacity-80">{rows[shown].label}</span>
        </span>
      </div>
      <div className="col-start-2 relative h-5 mt-3" aria-hidden="true">
        {labelIndexes.map(i => (
          <span
            key={i}
            className={`absolute max-w-[6rem] truncate ${i === 0 ? '' : i === last ? '-translate-x-full' : '-translate-x-1/2'}`}
            style={{ left: `${x(i)}%` }}
          >
            {rows[i].label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ResearchChart(props: ChartProps) {
  return props.type === 'line' ? <LineChart {...props} /> : <BarChart {...props} />;
}

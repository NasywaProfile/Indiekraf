import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

interface PlanCardProps {
  key?: React.Key;
  id: string | number;
  index: number;
  isEn: boolean;
  name: string;
  subtitle?: string;
  price: string;
  bullets: string[];
  badge?: string;
  highlighted?: boolean;
  buttonText: string;
  href?: string;
  onClick?: () => void;
}

// "Rp 5.000.000,- / Bulan" -> { amount: "Rp 5.000.000", unit: "/bulan" }
// Hanya merapikan tampilan; isi di CMS tidak berubah.
export function splitPrice(raw: string) {
  const [amountPart, ...rest] = String(raw || '').split('/');
  const amount = amountPart
    .trim()
    .replace(/\s*,?\s*-+$/, '')
    .replace(/^Rp\s*(?=\d)/i, 'Rp ');
  const unit = rest.join('/').trim();
  return { amount, unit: unit ? `/${unit.charAt(0).toLowerCase()}${unit.slice(1)}` : '' };
}

// Dipakai di Beranda dan halaman Daftar Harga. Induknya harus grid: empat baris di dalam kartu
// (nama, harga, isi, tombol) ikut baris grid induk, jadi selalu sejajar antar kartu.
export default function PlanCard({
  id, index, isEn, name, subtitle, price, bullets, badge, highlighted, buttonText, href, onClick,
}: PlanCardProps) {
  const { amount, unit } = splitPrice(price);
  const buttonClass = `site-btn site-btn-alt w-full ${highlighted ? 'hover:bg-blue-50 hover:text-[#0A2472]' : ''}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.05, ease: 'easeOut' }}
      className={`row-span-4 grid grid-rows-subgrid gap-y-4 site-card p-6 text-left ${highlighted ? 'bg-[#0A2472] text-white' : ''}`}
      id={`pricing-card-${id}`}
    >
      <div className="min-w-0">
        {highlighted && badge && (
          <span className="inline-block mb-2 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-xs font-bold uppercase tracking-wider">
            {badge}
          </span>
        )}
        <h3 className={`text-sub font-bold leading-snug break-words ${highlighted ? 'text-white' : 'text-[#0A2472]'}`}>
          {name}
        </h3>
        {subtitle && (
          <p className={`mt-1 text-sm leading-relaxed ${highlighted ? 'text-white/80' : 'text-slate-600'}`}>{subtitle}</p>
        )}
      </div>

      <div>
        <p className={`text-xs font-medium ${highlighted ? 'text-white/70' : 'text-slate-600'}`}>
          {isEn ? 'Starting from' : 'Mulai dari'}
        </p>
        <p className="flex flex-wrap items-baseline gap-x-1">
          <span className={`text-sub font-bold tracking-tight tabular-nums ${highlighted ? 'text-white' : 'text-[#0A2472]'}`}>{amount}</span>
          {unit && <span className={`text-xs font-medium ${highlighted ? 'text-white/70' : 'text-slate-600'}`}>{unit}</span>}
        </p>
      </div>

      <ul className={`pt-4 border-t space-y-2 ${highlighted ? 'border-white/15' : 'border-[#0A2472]/12'}`}>
        {bullets.map((bullet, i) => (
          <li key={i} className={`flex items-start gap-2 text-sm leading-relaxed ${highlighted ? 'text-white/90' : 'text-slate-600'}`}>
            <Check className={`w-4 h-4 mt-0.5 shrink-0 ${highlighted ? 'text-blue-200' : 'text-blue-600'}`} />
            <span className="min-w-0">{bullet}</span>
          </li>
        ))}
      </ul>

      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass} id={`price-btn-${id}`}>
          {buttonText}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={buttonClass} id={`price-btn-${id}`}>
          {buttonText}
        </button>
      )}
    </motion.div>
  );
}

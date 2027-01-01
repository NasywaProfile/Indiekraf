import { useEffect, useRef, useState } from 'react';
import { Monitor, Smartphone, X } from 'lucide-react';
import type { Settings } from '../../../web/src/content';
import type { PreviewMessage } from '../../../web/src/preview';
import type { Lang } from '../lib/fields';

interface PreviewProps {
  path: string;
  settings: Settings;
  lang: Lang;
  /** Bagian yang sedang diubah. */
  anchor?: string;
  onClose: () => void;
}

const WIDTHS = { komputer: 1280, hp: 390 };

/** Halaman website yang ikut berubah saat kolom diketik. Belum tersimpan sampai tombol Simpan ditekan. */
export default function Preview({ path, settings, lang, anchor, onClose }: PreviewProps) {
  const [device, setDevice] = useState<keyof typeof WIDTHS>(window.innerWidth < 768 ? 'hp' : 'komputer');
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [box, setBox] = useState({ width: 0, height: 0 });
  const frame = useRef<HTMLIFrameElement>(null);
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin === window.location.origin && e.source === frame.current?.contentWindow && e.data?.type === 'cms-preview-ready') setReady(true);
    };
    window.addEventListener('message', onMessage);
    const timer = window.setTimeout(() => setFailed(true), 15000);
    return () => {
      window.removeEventListener('message', onMessage);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setBox({ width: entry.contentRect.width, height: entry.contentRect.height }));
    observer.observe(holder.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => {
      const message: PreviewMessage = { type: 'cms-preview', settings, language: lang, section: anchor };
      frame.current?.contentWindow?.postMessage(message, window.location.origin);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [ready, settings, lang, anchor]);

  const width = WIDTHS[device];
  const scale = box.width ? Math.min(1, box.width / width) : 0;

  return (
    <div className="flex h-full flex-col overflow-hidden bg-white xl:rounded-box xl:border xl:border-[#dfe5f0]">
      <div className="flex items-center gap-2 border-b border-[#dfe5f0] px-3 py-2">
        <div className="mr-auto min-w-0">
          <p className="text-sm font-semibold text-slate-800">Pratinjau</p>
          <p className="text-xs text-slate-600">Ikut berubah saat kamu mengetik</p>
        </div>
        {([['komputer', Monitor, 'Komputer'], ['hp', Smartphone, 'HP']] as const).map(([id, Icon, label]) => (
          <button key={id} type="button" aria-pressed={device === id} onClick={() => setDevice(id)} className={`flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-sm font-medium ${device === id ? 'bg-[#e3ebfc] text-[#0A2472]' : 'text-slate-600 hover:bg-slate-100'}`}>
            <Icon className="size-4" />
            {label}
          </button>
        ))}
        <button type="button" className="cms-icon-btn xl:hidden" aria-label="Tutup pratinjau" onClick={onClose}><X className="size-5" /></button>
      </div>
      <div ref={holder} className="relative min-h-0 flex-1 overflow-hidden bg-slate-100">
        {scale > 0 && (
          <iframe
            ref={frame}
            src={path}
            title="Pratinjau website"
            className="absolute top-0 origin-top-left border-0 bg-white"
            style={{ width, height: box.height / scale, transform: `scale(${scale})`, left: Math.max(0, (box.width - width * scale) / 2) }}
          />
        )}
        {!ready && (
          <p className="absolute inset-0 flex items-center justify-center bg-slate-50 p-6 text-center text-sm text-slate-600">
            {failed ? 'Pratinjau belum bisa dibuka. Kamu tetap bisa mengubah dan menyimpan seperti biasa.' : 'Membuka pratinjau…'}
          </p>
        )}
      </div>
    </div>
  );
}

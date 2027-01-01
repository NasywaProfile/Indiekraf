import type { ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import type { Lang } from '../lib/fields';

export function PageTitle({ title, intro, path, children }: { title: string; intro: string; path?: string; children?: ReactNode }) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold tracking-tight text-[#0A2472]">{title}</h1>
        <p className="mt-1 text-[15px] text-slate-600">{intro}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {children}
        {path && (
          <a href={path} target="_blank" rel="noopener noreferrer" className="cms-btn">
            <ExternalLink className="size-4" />
            Buka halamannya
          </a>
        )}
      </div>
    </header>
  );
}

/** Dua bahasa diisi bergantian, supaya formulirnya tidak penuh kolom ganda. */
export function LanguagePicker({ lang, onChange }: { lang: Lang; onChange: (lang: Lang) => void }) {
  return (
    <div className="cms-card flex flex-wrap items-center gap-x-4 gap-y-2 p-3">
      <p className="text-sm font-semibold text-slate-800" id="pilih-bahasa">Tulisan yang diubah</p>
      <div role="group" aria-labelledby="pilih-bahasa" className="flex rounded-lg bg-slate-100 p-1">
        {([['id', 'Indonesia'], ['en', 'Inggris']] as const).map(([code, label]) => (
          <button key={code} type="button" aria-pressed={lang === code} onClick={() => onChange(code)} className={`min-h-10 cursor-pointer rounded-md px-4 text-sm font-semibold ${lang === code ? 'bg-[#0A2472] text-white' : 'text-slate-700 hover:text-[#0A2472]'}`}>
            {label}
          </button>
        ))}
      </div>
      {lang === 'en' && <p className="basis-full text-sm text-slate-600">Hanya tulisan yang perlu diterjemahkan yang tampil. Foto, tautan, dan urutan diubah di bahasa Indonesia.</p>}
    </div>
  );
}

interface SaveBarProps {
  message: string;
  /** Jumlah tulisan yang versi Inggrisnya belum ikut diubah. */
  untranslated: number;
  saving: boolean;
  canSave?: boolean;
  cancelLabel?: string;
  onCancel: () => void;
  onEnglish: () => void;
}

/** Selalu terlihat di bawah layar selama ada yang belum disimpan. Dipakai di dalam <form>. */
export function SaveBar({ message, untranslated, saving, canSave = true, cancelLabel = 'Batalkan', onCancel, onEnglish }: SaveBarProps) {
  return (
    <div className="sticky bottom-0 z-20 -mx-4 mt-6 border-t border-[#cfd9ec] bg-white px-4 py-3 shadow-[0_-6px_20px_rgb(10_36_114/0.08)] sm:mx-0 sm:mb-4 sm:rounded-box sm:border" role="status">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 text-sm text-slate-700">
          <p className="font-semibold">{message}</p>
          {untranslated > 0 && (
            <p>
              {untranslated} tulisan belum diubah versi Inggrisnya.{' '}
              <button type="button" onClick={onEnglish} className="cursor-pointer font-semibold text-blue-700 underline underline-offset-2">Ubah sekarang</button>
            </p>
          )}
        </div>
        <div className="ml-auto flex gap-2">
          <button type="button" className="cms-btn" onClick={onCancel} disabled={saving}>{cancelLabel}</button>
          <button type="submit" className="cms-btn cms-btn-main min-w-28" disabled={saving || !canSave}>{saving ? 'Menyimpan…' : 'Simpan'}</button>
        </div>
      </div>
    </div>
  );
}

export const Loading = () => <p className="py-16 text-center text-slate-600" role="status">Memuat isi halaman…</p>;

export function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="cms-card p-8 text-center" role="alert">
      <p className="font-semibold text-slate-800">Isi halaman belum bisa dibuka</p>
      <p className="mt-1 text-sm text-slate-600">{message}</p>
      <button type="button" className="cms-btn mt-4" onClick={onRetry}>Coba lagi</button>
    </div>
  );
}

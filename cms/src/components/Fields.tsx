import { useId, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, ImagePlus, Plus, Trash2 } from 'lucide-react';
import { ICONS, siteIcon } from '../../../web/src/icons';
import { PAGE_PATHS, pageFromId, type PageKey } from '../../../web/src/routes';
import { useToast } from '../context/ToastContext';
import { hasEnglish, nameFor, toLines, type Field, type Lang, type Values } from '../lib/fields';
import { parseRows } from '../lib/chartRows';
import { uploadImage, uploadPdf } from '../lib/upload';

export type Change = (name: string, update: (old: any) => any) => void;

interface FieldsProps {
  fields: Field[];
  values: Values;
  lang: Lang;
  onChange: Change;
  /** Isi bawaan yang dipakai website kalau kolomnya dikosongkan. */
  fallback?: (name: string) => string | undefined;
}

type Of<K extends Field['kind']> = Extract<Field, { kind: K }>;

/** Gambar semua kolom isian. Saat bahasa Inggris dipilih, hanya tulisan yang perlu diterjemahkan yang tampil. */
export default function Fields({ fields, values, lang, onChange, fallback }: FieldsProps) {
  const shown = fields.filter(f => (!f.when || f.when(values)) && (lang === 'id' || hasEnglish(f)));
  return (
    <div className="space-y-5">
      {shown.map(field => (
        <FieldRow key={field.id} field={field} values={values} lang={lang} onChange={onChange} fallback={fallback} />
      ))}
    </div>
  );
}

function FieldRow({ field, values, lang, onChange, fallback }: Omit<FieldsProps, 'fields'> & { field: Field }) {
  const id = useId();
  const name = nameFor(field, lang);
  const value = values[name];
  const english = lang === 'id' && field.en ? field.en : null;
  // Harga, nama, dan tulisan lain yang sama di kedua bahasa ikut berubah bersama.
  const sameInEnglish = english && String(value ?? '') !== '' && String(value) === String(values[english] ?? '');
  const set = (next: any) => {
    onChange(name, () => next);
    if (sameInEnglish) onChange(english, () => next);
  };
  const builtIn = fallback?.(name);

  if (field.kind === 'note') {
    return (
      <div className="rounded-box bg-[#eef3fd] px-4 py-3 text-sm leading-relaxed text-slate-700">
        {field.label}
        {field.go && <a href={`#${field.go}`} className="ml-1 font-semibold text-blue-700 underline underline-offset-2">{field.goLabel}</a>}
      </div>
    );
  }
  if (field.kind === 'list') return <ListField field={field} items={values[field.id] ?? []} lang={lang} onChange={onChange} />;

  const indonesian = lang === 'en' && field.en ? (field.kind === 'lines' ? toLines(values[field.id]).join(', ') : values[field.id]) : '';
  const wrap = (control: ReactNode, labelled = true) => (
    <div>
      {labelled ? <label htmlFor={id} className="cms-label">{field.label}</label> : <p id={`${id}-label`} className="cms-label">{field.label}</p>}
      {control}
      {indonesian && <p className="cms-help">Indonesianya: {indonesian}</p>}
      {!value && builtIn && <p className="cms-help">Kalau dikosongkan, website memakai tulisan bawaan yang terlihat samar di kotak ini.</p>}
      {field.help && <p className="cms-help" id={`${id}-help`}>{field.help}</p>}
    </div>
  );
  const common = { id, 'aria-describedby': field.help ? `${id}-help` : undefined, className: 'cms-input' };

  switch (field.kind) {
    case 'text':
      return wrap(
        <>
          <input {...common} type="text" value={value ?? ''} onChange={e => set(e.target.value)} placeholder={builtIn || field.placeholder} required={field.required && lang === 'id'} list={field.list ? `${id}-list` : undefined} />
          {field.list && <datalist id={`${id}-list`}>{field.list.map(o => <option key={o} value={o} />)}</datalist>}
        </>
      );
    case 'long':
      return wrap(<textarea {...common} rows={field.rows ?? 3} style={tall(field.rows ?? 3)} value={value ?? ''} onChange={e => set(e.target.value)} placeholder={builtIn || field.placeholder} required={field.required && lang === 'id'} />);
    case 'lines': {
      const text = field.array ? toLines(value).join('\n') : value ?? '';
      return wrap(<textarea {...common} rows={4} style={tall(4)} value={text} onChange={e => set(field.array ? e.target.value.split('\n') : e.target.value)} placeholder={builtIn || field.placeholder} />);
    }
    case 'email':
      return wrap(<input {...common} type="email" value={value ?? ''} onChange={e => set(e.target.value)} placeholder={builtIn || 'nama@indiekraf.com'} />);
    case 'web':
      return wrap(<input {...common} type="text" inputMode="url" value={value ?? ''} onChange={e => set(e.target.value)} placeholder={builtIn || field.placeholder || 'contoh: https://indiekraf.com'} />);
    case 'whatsapp':
      return wrap(<WhatsAppInput common={common} value={value ?? ''} onChange={set} />);
    case 'link':
      return wrap(<LinkInput common={common} field={field} value={value ?? ''} onChange={set} />);
    case 'choice':
      return wrap(
        <select {...common} value={value ?? ''} onChange={e => set(e.target.value)}>
          {!field.options.some(o => o.value === (value ?? '')) && <option value={value ?? ''}>{value || 'Pilih salah satu'}</option>}
          {field.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      );
    case 'switch':
      return wrap(<Switch labelledBy={`${id}-label`} on={Boolean(value)} onLabel={field.on} offLabel={field.off} onChange={set} />, false);
    case 'icon':
      return wrap(<IconInput labelledBy={`${id}-label`} value={value ?? ''} onChange={set} />, false);
    case 'image':
      return wrap(<ImageInput field={field} value={value ?? ''} onChange={set} />, false);
    case 'date':
      return wrap(<input {...common} type="date" className="cms-input w-auto!" value={value ?? ''} onChange={e => set(e.target.value)} />);
    case 'number':
      return wrap(<input {...common} type="number" min={1} inputMode="numeric" className="cms-input w-32!" value={value ?? ''} onChange={e => set(e.target.value === '' ? '' : Number(e.target.value))} />);
    case 'pdf':
      return wrap(<PdfInput common={common} value={value ?? ''} onChange={set} />);
    case 'rows':
      return wrap(<RowsInput common={common} value={value ?? ''} onChange={set} />);
    case 'photos':
      return wrap(<PhotosInput photos={value ?? []} onChange={update => onChange(name, update)} />, false);
  }
}

/** Kotak tulisan ikut memanjang mengikuti isinya, paling pendek sekian baris. */
const tall = (rows: number) => ({ minHeight: `calc(${rows * 1.5}rem + 1.4rem)` });

type Common = { id: string; className: string; 'aria-describedby'?: string };

/** Nomor biasa ("0823 3757 6338") diubah menjadi tautan WhatsApp. */
function WhatsAppInput({ common, value, onChange }: { common: Common; value: string; onChange: (v: string) => void }) {
  const numberOf = (url: string) => url.match(/(?:phone=|wa\.me\/)\+?(\d+)/)?.[1] ?? '';
  const [typed, setTyped] = useState<string | null>(null);
  const number = numberOf(value);
  const shown = typed ?? (number ? `+${number}` : value);

  return (
    <input
      {...common}
      type="tel"
      value={shown}
      placeholder="contoh: 0823 3757 6338"
      onChange={e => {
        setTyped(e.target.value);
        const digits = e.target.value.replace(/\D/g, '').replace(/^0/, '62');
        onChange(digits ? `https://wa.me/${digits}` : '');
      }}
      onBlur={() => setTyped(null)}
    />
  );
}

const PAGE_NAMES: Record<PageKey, string> = {
  home: 'Beranda', about: 'Tentang Kami', services: 'Layanan', pricing: 'Daftar Harga',
  portfolio: 'Portofolio', blog: 'Blog', research: 'Riset', contact: 'Hubungi Kami',
};

function LinkInput({ common, field, value, onChange }: { common: Common; field: Of<'link'>; value: string; onChange: (v: string) => void }) {
  const isWeb = /[./:]/.test(value);
  const [web, setWeb] = useState(isWeb);
  const page = isWeb ? null : pageFromId(value);
  const selected = web ? 'web' : field.allow.includes('whatsapp') ? 'whatsapp' : page ?? '';

  return (
    <div className="space-y-2">
      <select
        {...common}
        value={selected}
        onChange={e => {
          const next = e.target.value;
          setWeb(next === 'web');
          if (next === 'web' || next === 'whatsapp') onChange('');
          else onChange(field.hash ? `#${next}` : next);
        }}
      >
        {!selected && <option value="">{value || 'Pilih halaman'}</option>}
        {field.allow.includes('page') && (Object.keys(PAGE_PATHS) as PageKey[]).map(p => <option key={p} value={p}>Halaman {PAGE_NAMES[p]}</option>)}
        {field.allow.includes('whatsapp') && <option value="whatsapp">{field.empty}</option>}
        {field.allow.includes('web') && <option value="web">Alamat web lain</option>}
      </select>
      {web && (
        <input className="cms-input" type="text" inputMode="url" aria-label={`${field.label}: alamat web`} value={value} onChange={e => onChange(e.target.value)} placeholder="contoh: https://indiekraf.com" />
      )}
    </div>
  );
}

export function Switch({ labelledBy, on, onLabel, offLabel, onChange }: { labelledBy: string; on: boolean; onLabel: string; offLabel: string; onChange: (on: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-labelledby={labelledBy} onClick={() => onChange(!on)} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg text-left">
      <span className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${on ? 'bg-[#0A2472]' : 'bg-slate-400'}`}>
        <span className={`absolute top-1 left-1 size-5 rounded-full bg-white shadow-sm transition-transform ${on ? 'translate-x-5' : ''}`} />
      </span>
      <span className="text-sm text-slate-700">{on ? onLabel : offLabel}</span>
    </button>
  );
}

function IconInput({ labelledBy, value, onChange }: { labelledBy: string; value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const Current = siteIcon(value, ICONS.Target.icon);
  return (
    <div>
      <button type="button" aria-expanded={open} aria-describedby={labelledBy} onClick={() => setOpen(!open)} className="cms-btn">
        <Current className="size-5" />
        {open ? 'Tutup pilihan ikon' : 'Ganti ikon'}
      </button>
      {open && (
        <div className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-2">
          {Object.entries(ICONS).map(([name, { icon: Icon, label }]) => (
            <button
              key={name}
              type="button"
              aria-pressed={Icon === Current}
              onClick={() => { onChange(name); setOpen(false); }}
              className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-lg border px-1 py-2.5 text-center text-xs leading-tight ${Icon === Current ? 'border-[#0A2472] bg-[#eef3fd] text-[#0A2472]' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              <Icon className="size-5" />
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function PdfInput({ common, value, onChange }: { common: Common; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      <input {...common} type="text" inputMode="url" className="cms-input min-w-56 flex-1" value={value} onChange={e => onChange(e.target.value)} placeholder="Pilih file atau tempel tautannya" />
      <UploadButton label={value ? 'Ganti file' : 'Pilih file'} accept="application/pdf" send={uploadPdf} onDone={([url]) => onChange(url)} />
    </div>
  );
}

function RowsInput({ common, value, onChange }: { common: Common; value: string; onChange: (v: string) => void }) {
  const { rows, badLine } = parseRows(value);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <textarea {...common} rows={8} value={value} onChange={e => onChange(e.target.value)} placeholder={'Jawa Timur; 1.234\nJawa Barat; 987,5'} />
      <div className="max-h-56 overflow-y-auto rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700" aria-live="polite">
        {badLine && <p className="mb-1 font-semibold text-red-700">Baris {badLine} belum terbaca.</p>}
        {rows.length === 0 && !badLine && <p className="text-slate-600">Angka yang terbaca muncul di sini.</p>}
        {rows.map((r, i) => (
          <p key={i} className="flex justify-between gap-3 py-0.5">
            <span className="min-w-0 truncate">{r.label}</span>
            <span className="font-semibold tabular-nums">{r.value.toLocaleString('id-ID', { maximumFractionDigits: 2 })}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

interface UploadButtonProps {
  label: string;
  multiple?: boolean;
  accept?: string;
  send?: (file: File) => Promise<string>;
  onDone: (urls: string[]) => void;
}

/** Tombol pilih berkas dari komputer atau HP, langsung diunggah. */
function UploadButton({ label, multiple, accept = 'image/*', send = uploadImage, onDone }: UploadButtonProps) {
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const upload = async (files: File[]) => {
    setBusy(true);
    const urls: string[] = [];
    for (const file of files) {
      try {
        urls.push(await send(file));
      } catch (err: any) {
        toast.error(err.message, 'Belum terunggah');
      }
    }
    setBusy(false);
    if (urls.length > 0) onDone(urls);
  };

  return (
    <>
      <button type="button" className="cms-btn" disabled={busy} onClick={() => input.current?.click()}>
        <ImagePlus className="size-4.5" />
        {busy ? 'Mengunggah…' : label}
      </button>
      <input
        ref={input}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={e => {
          const files = Array.from<File>(e.target.files ?? []);
          e.target.value = '';
          if (files.length > 0) upload(files);
        }}
      />
    </>
  );
}

const SHAPES = { cover: 'h-28 w-21 object-cover', wide: 'aspect-video w-44 object-cover', square: 'size-24 object-cover', logo: 'h-16 w-44 object-contain p-2' };

function ImageInput({ field, value, onChange }: { field: Of<'image'>; value: string; onChange: (v: string) => void }) {
  const src = value || field.fallback;
  const canRemove = value && value !== field.fallback;
  return (
    <div className="flex flex-wrap items-center gap-4">
      {src ? (
        <img src={src} alt="" className={`shrink-0 rounded-lg border border-slate-200 bg-slate-50 ${SHAPES[field.shape ?? 'wide']}`} />
      ) : (
        <div className={`flex shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-300 text-xs text-slate-500 ${SHAPES[field.shape ?? 'wide']}`}>Belum ada</div>
      )}
      <div className="flex flex-wrap gap-2">
        <UploadButton label={src ? 'Ganti gambar' : 'Pilih gambar'} onDone={([url]) => onChange(url)} />
        {canRemove && <button type="button" className="cms-btn" onClick={() => onChange('')}>{field.fallback ? 'Pakai gambar bawaan' : 'Hapus gambar'}</button>}
      </div>
    </div>
  );
}

function PhotosInput({ photos, onChange }: { photos: string[]; onChange: (update: (old: string[]) => string[]) => void }) {
  return (
    <div className="space-y-3">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((url, i) => (
          <li key={url + i} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
            <img src={url} alt={`Foto ${i + 1}`} className="aspect-video w-full bg-slate-50 object-cover" />
            <div className="flex justify-between">
              <MoveButtons index={i} count={photos.length} what={`foto ${i + 1}`} onMove={to => onChange(old => move(old, i, to))} />
              <button type="button" className="cms-icon-btn" disabled={photos.length === 1} aria-label={`Hapus foto ${i + 1}`} onClick={() => onChange(old => old.filter((_, n) => n !== i))}><Trash2 className="size-4.5" /></button>
            </div>
          </li>
        ))}
      </ul>
      <UploadButton label="Tambah foto" multiple onDone={urls => onChange(old => [...old, ...urls])} />
    </div>
  );
}

export const move = <T,>(list: T[], from: number, to: number): T[] => {
  const next = [...list];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
};

export function MoveButtons({ index, count, what, disabled, onMove }: { index: number; count: number; what: string; disabled?: boolean; onMove: (to: number) => void }) {
  if (count < 2) return <span />;
  return (
    <span className="flex shrink-0">
      <button type="button" className="cms-icon-btn" disabled={disabled || index === 0} aria-label={`Naikkan ${what}`} title="Naikkan" onClick={() => onMove(index - 1)}><ArrowUp className="size-4.5" /></button>
      <button type="button" className="cms-icon-btn" disabled={disabled || index === count - 1} aria-label={`Turunkan ${what}`} title="Turunkan" onClick={() => onMove(index + 1)}><ArrowDown className="size-4.5" /></button>
    </span>
  );
}

/** Nomor urut yang tersimpan disesuaikan dengan urutan di layar. */
const renumber = (items: any[]) => (items.some(i => i && 'order' in i) ? items.map((item, i) => ({ ...item, order: i + 1 })) : items);

let lastKey = 0;
const newKey = () => ++lastKey;

function ListField({ field, items, lang, onChange }: { field: Of<'list'>; items: any[]; lang: Lang; onChange: Change }) {
  const { confirmDialog } = useToast();
  const [openKey, setOpenKey] = useState<number | null>(null);
  // Tanda pengenal tiap baris, supaya baris yang terbuka tetap terbuka setelah dipindah.
  const keys = useRef<number[]>([]);
  if (keys.current.length !== items.length) keys.current = items.map(newKey);

  const canEdit = lang === 'id' && !field.fixed;
  const canAdd = canEdit && field.create && (!field.max || items.length < field.max);
  const update = (change: (old: any[]) => any[]) => onChange(field.id, old => renumber(change(old ?? [])));

  const add = () => {
    const key = newKey();
    keys.current = [...keys.current, key];
    update(old => [...old, field.create!()]);
    setOpenKey(key);
  };
  const remove = (key: number, title: string) =>
    confirmDialog({
      title: `Hapus ${field.noun} ini?`,
      message: `"${title || 'Tanpa nama'}" dihapus dari daftar. ${field.removeWarning ?? 'Website baru berubah setelah kamu menekan Simpan.'}`,
      confirmText: 'Hapus',
      onConfirm: () => {
        const at = keys.current.indexOf(key);
        keys.current = keys.current.filter(k => k !== key);
        update(old => old.filter((_, i) => i !== at));
      },
    });

  return (
    <div>
      <p className="cms-label">{field.label}</p>
      {field.help && <p className="cms-help mt-0! mb-2">{field.help}</p>}
      <ul className="space-y-2">
        {items.map((item, i) => {
          const key = keys.current[i];
          const open = openKey === key;
          const title = field.title(item, lang) || `${field.noun[0].toUpperCase()}${field.noun.slice(1)} baru`;
          const Icon = field.icon ? siteIcon(item[field.icon], ICONS.Target.icon) : null;
          return (
            <li key={key} className={`rounded-box border bg-white ${open ? 'border-[#0A2472]/50' : 'border-slate-300'}`}>
              <div className="flex items-center gap-1 p-1.5">
                <button type="button" aria-expanded={open} onClick={() => setOpenKey(open ? null : key)} className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg px-2 text-left hover:bg-slate-50">
                  {field.image && <img src={item[field.image] || '/gambar.jpg'} alt="" className="h-9 w-14 shrink-0 rounded-md bg-slate-100 object-cover" />}
                  {Icon && <Icon className="size-5 shrink-0 text-[#0A2472]" />}
                  <span className="min-w-0 flex-1 text-[15px] leading-snug font-medium break-words text-slate-800">{title}</span>
                  {field.visible && !item[field.visible] && <HiddenTag />}
                  <ChevronDown className={`size-5 shrink-0 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
                {lang === 'id' && <MoveButtons index={i} count={items.length} what={title} onMove={to => { keys.current = move(keys.current, i, to); update(old => move(old, i, to)); }} />}
              </div>
              {open && (
                <div className="space-y-5 border-t border-slate-200 p-4">
                  <Fields
                    fields={field.fields}
                    values={item}
                    lang={lang}
                    onChange={(name, change) => update(old => old.map((o, n) => (n === keys.current.indexOf(key) ? { ...o, [name]: change(o[name]) } : o)))}
                  />
                  {canEdit && items.length > 1 && (
                    <button type="button" className="cms-btn cms-btn-danger" onClick={() => remove(key, title)}>
                      <Trash2 className="size-4.5" />
                      Hapus {field.noun}
                    </button>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {canAdd && (
        <button type="button" className="cms-btn mt-3" onClick={add}>
          <Plus className="size-4.5" />
          Tambah {field.noun}
        </button>
      )}
      {canEdit && field.max && items.length >= field.max && <p className="cms-help">Paling banyak {field.max} {field.noun}. Hapus salah satu untuk menambah yang baru.</p>}
    </div>
  );
}

export const HiddenTag = () => <span className="shrink-0 rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-700">Disembunyikan</span>;

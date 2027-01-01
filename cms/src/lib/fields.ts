import { webUrl } from '../../../web/src/routes';

/** Jenis-jenis kolom isian di CMS. Satu daftar kolom dipakai untuk menggambar formulirnya. */
export type Lang = 'id' | 'en';
export type Values = Record<string, any>;

interface Base {
  /** Nama data yang disimpan (bahasa Indonesia, atau satu-satunya kalau tidak dua bahasa). */
  id: string;
  /** Nama data untuk bahasa Inggris. Tidak diisi kalau isinya sama untuk kedua bahasa. */
  en?: string;
  label: string;
  help?: string;
  /** Hanya ditampilkan kalau syarat ini terpenuhi. */
  when?: (values: Values) => boolean;
}

export type Field = Base & (
  | { kind: 'text'; placeholder?: string; required?: boolean; list?: string[] }
  | { kind: 'long'; rows?: number; placeholder?: string; required?: boolean }
  /** Satu baris satu poin. `array`: disimpan sebagai daftar, bukan satu teks. */
  | { kind: 'lines'; array?: boolean; placeholder?: string }
  | { kind: 'image'; fallback?: string; shape?: 'wide' | 'logo' | 'square' | 'cover' }
  | { kind: 'photos' }
  /** `hash`: halaman disimpan sebagai "#layanan". `empty`: pilihan kalau dikosongkan. */
  | { kind: 'link'; allow: ('page' | 'whatsapp' | 'web')[]; hash?: boolean; empty?: string }
  | { kind: 'whatsapp' }
  | { kind: 'web'; placeholder?: string }
  | { kind: 'email' }
  | { kind: 'icon' }
  | { kind: 'date' }
  | { kind: 'number' }
  | { kind: 'pdf'; required?: boolean }
  /** Angka untuk grafik, ditulis "nama; angka" per baris. */
  | { kind: 'rows'; required?: boolean }
  | { kind: 'switch'; on: string; off: string }
  | { kind: 'choice'; options: { value: string; label: string }[] }
  | { kind: 'note'; go?: string; goLabel?: string }
  | {
      kind: 'list';
      /** Sebutan satu isi, misalnya "foto" atau "kartu". */
      noun: string;
      fields: Field[];
      title: (item: any, lang: Lang) => string;
      image?: string;
      icon?: string;
      /** Tidak bisa ditambah dan dihapus, hanya diubah dan diurutkan. */
      fixed?: boolean;
      max?: number;
      create?: () => any;
      removeWarning?: string;
      /** Nama kolom tampil/tidak tampil di baris daftar. */
      visible?: string;
    }
);

type Options<K extends Field['kind']> = Partial<Omit<Extract<Field, { kind: K }>, 'kind' | 'id' | 'en' | 'label'>>;

/** Teks dua bahasa dari pengaturan website: `<kunci>_id` dan `<kunci>_en`. */
export const text = (key: string, label: string, o: Options<'text'> = {}): Field => ({ kind: 'text', id: `${key}_id`, en: `${key}_en`, label, ...o });
export const long = (key: string, label: string, o: Options<'long'> = {}): Field => ({ kind: 'long', id: `${key}_id`, en: `${key}_en`, label, ...o });
/** Sama seperti di atas, tetapi nama datanya ditulis sendiri (dipakai di dalam daftar). */
export const pair = (id: string, en: string, label: string, o: Options<'text'> = {}): Field => ({ kind: 'text', id, en, label, ...o });
export const longPair = (id: string, en: string, label: string, o: Options<'long'> = {}): Field => ({ kind: 'long', id, en, label, ...o });

/** "instagram.com/indiekraf" menjadi "https://instagram.com/indiekraf". */
const fullUrl = (value: unknown): string => {
  const url = String(value ?? '').trim();
  return url ? webUrl(url) : '';
};

/** Nama data yang sedang diubah menurut bahasa yang dipilih. */
export const nameFor = (f: Field, lang: Lang) => (lang === 'en' && f.en ? f.en : f.id);

/** Semua nama data milik satu kolom. */
export const namesOf = (f: Field) => (f.en ? [f.id, f.en] : [f.id]);

/** Punya tulisan yang berbeda untuk bahasa Inggris. */
export const hasEnglish = (f: Field): boolean => Boolean(f.en) || (f.kind === 'list' && f.fields.some(hasEnglish));

/** Poin-poin dari database bisa berupa daftar, teks JSON, atau teks biasa. */
export const toLines = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value !== 'string' || !value.trim()) return [];
  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed.map(String);
  } catch {
    // Bukan JSON, berarti satu baris satu poin.
  }
  return value.split('\n');
};

/** Rapikan isi satu kolom sebelum dibandingkan, dipratinjau, atau disimpan. */
export function tidy(field: Field, value: any): any {
  switch (field.kind) {
    case 'lines': {
      const lines = toLines(value).map(l => l.trim()).filter(Boolean);
      return field.array ? lines : lines.join('\n');
    }
    case 'list':
      return (Array.isArray(value) ? value : []).map(item => tidyAll(field.fields, item));
    case 'photos':
      return Array.isArray(value) ? value : [];
    case 'web':
      return fullUrl(value);
    case 'link':
      return field.allow.includes('web') && /\.\w/.test(value ?? '') ? fullUrl(value) : value ?? '';
    case 'text':
    case 'long':
    case 'email':
      return typeof value === 'string' ? value.trim() : value ?? '';
    default:
      return value ?? '';
  }
}

export function tidyAll(fields: Field[], values: Values): Values {
  const out = { ...values };
  for (const f of fields) {
    if (f.kind === 'note') continue;
    for (const name of namesOf(f)) out[name] = tidy(f, values[name]);
  }
  return out;
}

const same = (a: unknown, b: unknown) => JSON.stringify(a ?? '') === JSON.stringify(b ?? '');

/** Berapa tulisan Indonesia yang berubah atau baru, tetapi versi Inggrisnya belum disentuh. */
export function countUntranslated(fields: Field[], before: Values, now: Values): number {
  let count = 0;
  for (const f of fields) {
    if (f.kind === 'note' || (f.when && !f.when(now))) continue;
    if (f.en && !same(tidy(f, before[f.id]), tidy(f, now[f.id])) && same(tidy(f, before[f.en]), tidy(f, now[f.en]))) count++;
    if (f.kind === 'list') {
      const old: any[] = before[f.id] ?? [];
      (now[f.id] ?? []).forEach((item: any, i: number) => {
        const match = item.id == null ? old[i] : old.find(o => o.id === item.id);
        count += countUntranslated(f.fields, match ?? {}, item);
      });
    }
  }
  return count;
}

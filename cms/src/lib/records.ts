import { parseRows, rowsToText } from './chartRows';
import { longPair, pair, type Field, type Values } from './fields';

/** Jenis isi yang berupa daftar: artikel, portofolio, dan paket harga. */
export interface RecordKind {
  page: string;
  api: string;
  /** Sebutan satu isi. */
  noun: string;
  listLabel: string;
  textLabel: string;
  /** Kolom yang menentukan tampil atau tidaknya di website. */
  visible: string;
  /** Bisa diurutkan sendiri. Kalau tidak, yang terbaru di atas. */
  ordered: boolean;
  orderHelp: string;
  image?: string;
  title: (item: Values) => string;
  detail: (item: Values) => string;
  fields: (items: Values[], groups: PriceGroup[]) => Field[];
  blank: (groups: PriceGroup[]) => Values;
  /** Ubah bentuk isi sebelum diisi di formulir, dan sebelum dikirim ke server. */
  open?: (item: Values) => Values;
  prepare?: (item: Values) => Values;
  /** Alasan belum bisa disimpan, kalau ada. */
  problem?: (item: Values) => string | null;
}

export interface PriceGroup {
  categoryName: string;
  [key: string]: any;
}

const choices = (items: Values[], name: string) => [...new Set(items.map(i => i[name]).filter(Boolean))] as string[];
const shown = (name: string, noun: string): Field => ({ kind: 'switch', id: name, label: 'Tampilkan di website', on: `Ya, ${noun} ini tampil`, off: 'Tidak, disembunyikan dulu' });
const firstLine = (text: unknown) => String(text ?? '').split('\n')[0];

export const ARTICLES: RecordKind = {
  page: 'blog', api: '/api/blog', noun: 'artikel', listLabel: 'Daftar artikel', textLabel: 'Tulisan di halaman Blog',
  visible: 'is_published', ordered: false, orderHelp: 'Artikel terbaru selalu tampil paling atas.', image: 'image_url',
  title: a => a.title, detail: a => a.category,
  fields: items => [
    shown('is_published', 'artikel'),
    pair('title', 'title_en', 'Judul', { required: true }),
    pair('category', 'category_en', 'Kategori', { required: true, list: choices(items, 'category'), help: 'Pilih yang sudah ada atau ketik kategori baru.' }),
    { kind: 'image', id: 'image_url', label: 'Foto sampul', fallback: '/gambar.jpg' },
    longPair('description', 'description_en', 'Ringkasan', { required: true, rows: 3, help: 'Satu atau dua kalimat yang tampil di daftar artikel.' }),
    longPair('content', 'content_en', 'Isi artikel', { required: true, rows: 16, help: 'Tekan Enter untuk membuat paragraf baru.' }),
    pair('author', 'author_en', 'Nama penulis', { placeholder: 'Tim Indiekraf' }),
  ],
  blank: () => ({ title: '', category: '', image_url: '', description: '', content: '', author: 'Tim Indiekraf', author_en: 'Indiekraf Team', is_published: true }),
};

export const PROJECTS: RecordKind = {
  page: 'portfolio', api: '/api/portfolio', noun: 'portofolio', listLabel: 'Daftar portofolio', textLabel: 'Tulisan di halaman Portofolio',
  visible: 'is_active', ordered: true, orderHelp: 'Urutan di sini sama dengan urutan di website.', image: 'image_url',
  title: p => firstLine(p.title), detail: p => [p.client, p.category].filter(Boolean).join(', '),
  fields: items => [
    shown('is_active', 'portofolio'),
    pair('title', 'title_en', 'Nama proyek', { required: true }),
    pair('client', 'client_en', 'Nama klien'),
    pair('category', 'category_en', 'Jenis pekerjaan', { list: choices(items, 'category'), help: 'Pilih yang sudah ada atau ketik yang baru.' }),
    { kind: 'image', id: 'image_url', label: 'Foto', fallback: '/gambar.jpg' },
    longPair('description', 'description_en', 'Cerita singkat', { rows: 4 }),
    { kind: 'choice', id: 'action_type', label: 'Kalau diklik', options: [{ value: 'popup', label: 'Membuka gambar besar' }, { value: 'link', label: 'Membuka alamat web' }] },
    { kind: 'image', id: 'popup_image_url', label: 'Gambar besar', help: 'Kalau kosong, memakai foto di atas.', when: v => v.action_type === 'popup' },
    { kind: 'web', id: 'link_url', label: 'Alamat web', help: 'Kalau kosong, yang terbuka gambar besarnya.', when: v => v.action_type !== 'popup' },
    pair('btn_text_id', 'btn_text_en', 'Tulisan tombol', { placeholder: 'Lihat Detail' }),
  ],
  blank: () => ({ title: '', client: '', category: '', image_url: '', description: '', action_type: 'popup', popup_image_url: '', link_url: '', btn_text_id: '', btn_text_en: '', type: 'website', is_active: true }),
};

const HIGHLIGHTS = ['POPULER', 'BEST VALUE', 'PREMIUM'];

export const PACKAGES: RecordKind = {
  page: 'pricing', api: '/api/pricing', noun: 'paket', listLabel: 'Daftar paket', textLabel: 'Kelompok dan tulisan halaman',
  visible: 'is_active', ordered: true, orderHelp: 'Urutan di sini sama dengan urutan di website.',
  title: p => p.name, detail: p => p.price,
  fields: (_items, groups) => [
    shown('is_active', 'paket'),
    pair('name', 'name_en', 'Nama paket', { required: true }),
    { kind: 'choice', id: 'category', label: 'Kelompok', options: groups.map(g => ({ value: g.categoryName, label: g.categoryName })), help: 'Kelompok baru dibuat di bagian "Kelompok dan tulisan halaman".' },
    pair('price', 'price_en', 'Harga', { required: true, placeholder: 'contoh: Rp 500.000 / bulan' }),
    longPair('subtitle', 'subtitle_en', 'Penjelasan singkat', { rows: 2, help: 'Boleh kosong.' }),
    { kind: 'lines', id: 'bullets', en: 'bullets_en', array: true, label: 'Yang didapat', help: 'Satu baris satu poin.' },
    { kind: 'choice', id: 'badge', label: 'Tampilan kartu', options: [{ value: '', label: 'Kartu putih biasa' }, ...HIGHLIGHTS.map(b => ({ value: b, label: `Ditonjolkan warna biru, berlabel ${b}` }))] },
    pair('btn_text_id', 'btn_text_en', 'Tulisan tombol', { placeholder: 'Hubungi Kami' }),
    { kind: 'web', id: 'btn_link', label: 'Tombol membuka alamat', help: 'Kalau kosong, tombolnya membuka halaman Hubungi Kami.' },
  ],
  blank: groups => ({ name: '', category: groups[0]?.categoryName ?? '', price: '', subtitle: '', bullets: [], bullets_en: [], badge: '', btn_text_id: '', btn_text_en: '', btn_link: '', is_active: true }),
  prepare: p => ({
    ...p,
    badge_en: p.badge || '',
    slug: p.slug || `${String(p.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'paket'}-${Date.now().toString(36)}`,
  }),
};

const isData = (v: Values) => v.type === 'data';
const isBook = (v: Values) => v.type !== 'data';
const today = () => new Date().toLocaleDateString('sv-SE');

export const RESEARCH_ITEMS: RecordKind = {
  page: 'research', api: '/api/research', noun: 'riset', listLabel: 'Daftar riset', textLabel: 'Tulisan di halaman Riset',
  visible: 'is_published', ordered: false, orderHelp: 'Yang tanggal terbitnya paling baru tampil paling atas.',
  title: r => r.title, detail: r => [isData(r) ? 'Data' : 'E-book', r.category, r.published_at].filter(Boolean).join(', '),
  fields: items => [
    shown('is_published', 'riset'),
    { kind: 'choice', id: 'type', label: 'Jenis', options: [{ value: 'ebook', label: 'E-book: PDF yang tampil di rak buku' }, { value: 'data', label: 'Data: angka yang tampil sebagai grafik' }] },
    pair('title', 'title_en', 'Judul', { required: true }),
    pair('category', 'category_en', 'Kategori', { required: true, list: choices(items, 'category'), help: 'Pilih yang sudah ada atau ketik kategori baru.' }),
    longPair('description', 'description_en', 'Ringkasan', { rows: 3 }),
    { kind: 'pdf', id: 'file_url', label: 'File PDF', required: true, when: isBook, help: 'Paling besar 20 MB. Kalau ditolak server, unggah ke Google Drive lalu tempel tautannya di sini. Pastikan siapa saja yang punya tautan bisa membukanya.' },
    { kind: 'image', id: 'cover_url', label: 'Sampul', shape: 'cover', when: isBook, help: 'Gambar tegak dengan perbandingan 3:4. Kalau kosong, judulnya dipakai sebagai sampul.' },
    longPair('synopsis', 'synopsis_en', 'Sinopsis', { rows: 5, when: isBook, help: 'Boleh kosong. Beri satu baris kosong di antara paragraf.' }),
    { kind: 'number', id: 'page_count', label: 'Jumlah halaman', when: isBook, help: 'Boleh kosong.' },
    { kind: 'choice', id: 'chart_type', label: 'Bentuk grafik', when: isData, options: [{ value: 'bar', label: 'Batang: membandingkan, misalnya antar kota' }, { value: 'line', label: 'Garis: perubahan dari waktu ke waktu' }] },
    { kind: 'rows', id: 'rows_text', label: 'Angka', required: true, when: isData, help: 'Satu baris satu angka, ditulis: nama; angka. Bisa juga menempel dua kolom dari Excel. Titik untuk ribuan, koma untuk desimal.' },
    { kind: 'text', id: 'unit', label: 'Satuan', when: isData, placeholder: 'contoh: orang, %, Rp', help: 'Boleh kosong.' },
    { kind: 'text', id: 'source_name', label: 'Sumber data', required: true, when: isData, placeholder: 'contoh: BPS, 2026' },
    { kind: 'web', id: 'source_url', label: 'Tautan sumber', when: isData, help: 'Boleh kosong.' },
    { kind: 'date', id: 'published_at', label: 'Tanggal terbit' },
  ],
  blank: () => ({ type: 'ebook', title: '', category: '', description: '', file_url: '', cover_url: '', synopsis: '', page_count: '', chart_type: 'bar', rows_text: '', unit: '', source_name: '', source_url: '', published_at: today(), is_published: true }),
  open: r => ({ ...r, chart_type: r.chart_type || 'bar', rows_text: r.rows_text ?? rowsToText(r.chart_data) }),
  problem: r => {
    const { badLine } = parseRows(r.rows_text);
    return isData(r) && badLine ? `Angka di baris ${badLine} belum terbaca. Contoh penulisan: Jawa Timur; 1.234` : null;
  },
  // Kolom milik jenis yang lain dikosongkan supaya tidak ada isi sisa.
  prepare: ({ rows_text, ...r }) =>
    isData(r)
      ? { ...r, chart_data: parseRows(rows_text).rows, file_url: null, cover_url: null, synopsis: null, synopsis_en: null, page_count: null }
      : { ...r, page_count: r.page_count || null, chart_type: null, chart_data: null, unit: null, source_name: null, source_url: null },
};

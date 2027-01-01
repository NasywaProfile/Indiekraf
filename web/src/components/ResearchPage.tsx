import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Link2, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PAGE_PATHS } from '../routes';
import PageHeader from './PageHeader';
import ResearchChart, { ChartRow, ChartThumb, keyIndex } from './ResearchChart';

interface ResearchReport {
  id: number;
  type: 'ebook' | 'data';
  title: string;
  title_en: string | null;
  category: string;
  category_en: string | null;
  description: string | null;
  description_en: string | null;
  synopsis?: string | null;
  synopsis_en?: string | null;
  page_count?: number | null;
  cover_url: string | null;
  file_url: string | null;
  chart_type: 'bar' | 'line' | null;
  chart_data: ChartRow[] | null;
  unit: string | null;
  source_name: string | null;
  source_url: string | null;
  views: number;
  published_at: string | null;
}

const DATA_PER_PAGE = 6;

/** Alamat yang bisa ditampilkan di dalam halaman; null kalau harus dibuka di tab baru. */
function embedUrl(fileUrl: string): string | null {
  const drive = fileUrl.match(/^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;
  return fileUrl.startsWith('/') ? fileUrl : null;
}

const idFromUrl = () => Number(new URLSearchParams(window.location.search).get('id')) || null;

type Tab = 'rak' | 'data';
/** /riset?tab=data membuka tab Data & Grafik. */
const tabFromUrl = (): Tab => (new URLSearchParams(window.location.search).get('tab') === 'data' ? 'data' : 'rak');

/** Warna sampul cadangan untuk e-book yang belum punya gambar sampul di CMS. */
const BOOK_COLORS = ['#0A2472', '#1f6b5c', '#b8402a', '#47538f', '#22405f', '#7a2f4b'];
const bookColor = (r: { id: number }) => BOOK_COLORS[r.id % BOOK_COLORS.length];

const copy = {
  id: {
    search: 'Cari judul atau topik riset',
    all: 'Semua',
    loading: 'Memuat riset...',
    error: 'Riset belum bisa dimuat. Coba muat ulang halaman ini.',
    empty: 'Belum ada riset yang diterbitkan.',
    noMatch: 'Tidak ada riset yang cocok dengan pencarian ini.',
    back: 'Semua riset',
    open: 'Buka e-book',
    read: 'Baca e-book',
    latest: 'E-book pilihan',
    moreBooks: 'E-book lainnya',
    data: 'Data dan statistik',
    topics: 'Topik data',
    popular: 'Data Populer',
    more: 'Tampilkan lebih banyak',
    source: 'Sumber',
    table: 'Lihat angka dalam tabel',
    newestData: 'Data terbaru',
    topData: 'Paling sering dibuka',
    highest: 'Tertinggi',
    lowest: 'Terendah',
    last: 'Terakhir',
    related: 'Data lainnya',
    share: 'Salin tautan',
    copied: 'Tautan tersalin',
    tabBooks: 'Rak Buku',
    tabData: 'Data & Grafik',
    ebook: 'e-book',
    dataWord: 'data',
    noMatchIn: (what: string, q: string) => `Tidak ada ${what} untuk “${q}”. Coba kata lain atau buka tab sebelah.`,
    noBooks: 'Belum ada e-book yang diterbitkan.',
    noData: 'Belum ada data yang diterbitkan.',
    count: (n: number) => `${n} e-book`,
    synopsis: 'Sinopsis',
    year: 'Tahun',
    pages: 'Halaman',
    moreInTopic: 'Lainnya di topik ini',
    close: 'Tutup',
    copyFailed: 'Tautan belum bisa disalin otomatis. Salin alamat ini:',
    showTable: 'Lihat tabel',
    showChart: 'Lihat grafik',
    openData: 'Buka data',
  },
  en: {
    search: 'Search research titles or topics',
    all: 'All',
    loading: 'Loading research...',
    error: 'Research could not be loaded. Try reloading this page.',
    empty: 'No research has been published yet.',
    noMatch: 'No research matches this search.',
    back: 'All research',
    open: 'Open e-book',
    read: 'Read e-book',
    latest: 'Featured e-book',
    moreBooks: 'More e-books',
    data: 'Data and statistics',
    topics: 'Data topics',
    popular: 'Popular Data',
    more: 'Show more',
    source: 'Source',
    table: 'View the numbers as a table',
    newestData: 'Latest data',
    topData: 'Most viewed',
    highest: 'Highest',
    lowest: 'Lowest',
    last: 'Latest',
    related: 'More data',
    share: 'Copy link',
    copied: 'Link copied',
    tabBooks: 'Bookshelf',
    tabData: 'Data & Charts',
    ebook: 'e-books',
    dataWord: 'data',
    noMatchIn: (what: string, q: string) => `No ${what} found for “${q}”. Try another word or open the other tab.`,
    noBooks: 'No e-books have been published yet.',
    noData: 'No data has been published yet.',
    count: (n: number) => `${n} e-book${n === 1 ? '' : 's'}`,
    synopsis: 'Synopsis',
    year: 'Year',
    pages: 'Pages',
    moreInTopic: 'More on this topic',
    close: 'Close',
    copyFailed: 'The link could not be copied automatically. Copy this address:',
    showTable: 'View table',
    showChart: 'View chart',
    openData: 'Open data',
  },
};

/** Buku berdiri: sampul, tepi kertas di kanan, dan bayangan. */
function Book({ cover, title, large = false }: { cover: string | null; title: string; large?: boolean }) {
  return (
    <span className={`relative block aspect-[3/4] w-full transition-transform duration-300 group-hover:-translate-y-1 ${large ? 'drop-shadow-[14px_10px_16px_rgba(10,36,114,0.28)]' : 'drop-shadow-[6px_6px_8px_rgba(10,36,114,0.22)]'}`}>
      <span className={`absolute inset-y-[1.5%] right-0 rounded-r-[3px] bg-gradient-to-r from-slate-300 to-white ${large ? 'w-3' : 'w-1.5'}`} />
      <span className={`absolute inset-y-0 left-0 overflow-hidden rounded-[3px] bg-[#0A2472] ${large ? 'right-2' : 'right-1'}`}>
        {cover ? (
          <img src={cover} alt="" className="w-full h-full object-cover" />
        ) : (
          <span aria-hidden="true" className={`flex h-full flex-col justify-between text-white ${large ? 'p-4 pl-5 sm:p-6' : 'p-2.5'}`}>
            <span className={`font-bold leading-snug ${large ? 'text-sm sm:text-sub line-clamp-5 sm:line-clamp-7' : 'text-[9px] line-clamp-5'}`}>{title}</span>
            <span className={large ? 'text-sm text-white/70' : 'hidden'}>Indiekraf</span>
          </span>
        )}
        <span className="absolute inset-y-0 left-0 w-[7%] bg-gradient-to-r from-black/25 via-white/15 to-black/10" />
      </span>
    </span>
  );
}

export default function ResearchPage() {
  const { language, settings } = useLanguage();
  const isEn = (language || '').toLowerCase().startsWith('en');
  const lang = isEn ? 'en' : 'id';
  const text = {
    ...copy[lang],
    title: settings[`research_page_title_${lang}`],
    subtitle: settings[`research_page_subtitle_${lang}`],
  };
  const locale = isEn ? 'en-GB' : 'id-ID';

  const [reports, setReports] = useState<ResearchReport[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [limit, setLimit] = useState(DATA_PER_PAGE);
  const [selectedId, setSelectedId] = useState<number | null>(idFromUrl);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [tab, setTab] = useState<Tab>(tabFromUrl);
  const [showTable, setShowTable] = useState(false);

  // Popup buku
  const dlgRef = useRef<HTMLDialogElement>(null);
  const [book, setBook] = useState<ResearchReport | null>(null);
  const [openCount, setOpenCount] = useState(0);
  const [bookMsg, setBookMsg] = useState('');
  const srcRef = useRef<HTMLElement | null>(null);
  const animRef = useRef<Animation[]>([]);
  const closingRef = useRef(false);

  useEffect(() => {
    fetch('/api/research', { headers: { Accept: 'application/json' } })
      .then(res => (res.ok ? res.json() : Promise.reject(new Error(`Status ${res.status}`))))
      .then(data => {
        setReports(Array.isArray(data) ? data : []);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  // Tombol Kembali di browser dan tautan yang dibagikan (/riset?id=5).
  useEffect(() => {
    const onPopState = () => {
      setSelectedId(idFromUrl());
      setTab(tabFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const selected = reports.find(r => r.id === selectedId);

  useEffect(() => {
    if (selected) fetch(`/api/research/${selected.id}/view`, { method: 'POST', headers: { Accept: 'application/json' } }).catch(() => {});
  }, [selected?.id]);

  const view = (r: ResearchReport) => {
    const title = (isEn && r.title_en) || r.title;
    const topic = (isEn && r.category_en) || r.category;
    const date = r.published_at
      ? new Date(`${r.published_at}T00:00:00`).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
      : '';
    return { title, category: topic, description: (isEn && r.description_en) || r.description || '', date };
  };

  const formatter = (unit: string | null) => (value: number) => {
    const number = value.toLocaleString(locale, { maximumFractionDigits: 2 });
    if (!unit) return number;
    if (/^(rp|us\$|\$)$/i.test(unit)) return `${unit} ${number}`;
    return unit.startsWith('%') ? `${number}${unit}` : `${number} ${unit}`;
  };

  const listPath = (t: Tab) => (t === 'data' ? `${PAGE_PATHS.research}?tab=data` : PAGE_PATHS.research);
  const linkTo = (id: number | null) => (id ? `${PAGE_PATHS.research}?id=${id}` : listPath(tab));

  const switchTab = (next: Tab) => {
    setTab(next);
    window.history.replaceState(null, '', listPath(next));
  };
  const open = (e: React.MouseEvent, id: number | null) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    window.history.pushState(null, '', linkTo(id));
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const share = async (id: number) => {
    try {
      await navigator.clipboard.writeText(window.location.origin + linkTo(id));
      setCopiedId(id);
    } catch {
      // Peramban menolak akses papan klip: tampilkan alamatnya supaya bisa disalin sendiri.
      window.prompt(text.share, window.location.origin + linkTo(id));
    }
  };

  /** Salin ke papan klip; di alamat http biasa navigator.clipboard tidak tersedia, jadi pakai cara lama. */
  const copyText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      const area = document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      // Di luar popup modal tidak bisa dipilih, jadi ditaruh di dalam popup.
      (dlgRef.current?.open ? dlgRef.current : document.body).appendChild(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      area.remove();
      return ok;
    }
  };

  const copyBookLink = async (r: ResearchReport) => {
    const url = window.location.origin + linkTo(r.id);
    setBookMsg((await copyText(url)) ? text.copied : `${text.copyFailed} ${url}`);
  };

  const openBook = (r: ResearchReport, src: HTMLElement | null) => {
    if (srcRef.current) srcRef.current.style.visibility = '';
    srcRef.current = src;
    closingRef.current = false;
    setBookMsg('');
    setBook(r);
    setOpenCount(n => n + 1);
  };

  // Buka popup lalu jalankan animasi: buku terbang dari rak ke tengah, sampul dan halaman pertama terbuka.
  useLayoutEffect(() => {
    const dlg = dlgRef.current;
    if (!book || !dlg) return;
    if (!dlg.open) {
      document.documentElement.style.setProperty('--rc-sb', `${window.innerWidth - document.documentElement.clientWidth}px`);
      dlg.showModal();
    }
    animRef.current.forEach(a => a.cancel());
    animRef.current = [];
    dlg.querySelectorAll('.rc-paper').forEach(el => (el.scrollTop = 0));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const q = (s: string) => dlg.querySelector(s) as HTMLElement;
    const src = srcRef.current;
    const R = q('.rc-half').getBoundingClientRect();
    const S = src?.getBoundingClientRect();
    const phone = window.innerWidth <= 820;
    const middle = `translate(${phone ? 0 : -R.width / 2}px,0px) scale(1)`;
    const start = S
      ? `translate(${S.x + S.width / 2 - R.x - R.width / 2}px,${S.y + S.height / 2 - R.y - R.height / 2}px) scale(${S.width / R.width})`
      : `translate(${phone ? 0 : -R.width / 2}px,24px) scale(.94)`;
    const ease = 'cubic-bezier(.45,.05,.25,1)';
    const o: KeyframeAnimationOptions = { duration: 1500, fill: 'both' };
    const turn = (a: number, z: number): Keyframe[] => [
      { transform: 'rotateY(0deg)', offset: 0 },
      { transform: 'rotateY(0deg)', offset: a, easing: ease },
      { transform: 'rotateY(-180deg)', offset: z },
      { transform: 'rotateY(-180deg)', offset: 1 },
    ];
    if (src) src.style.visibility = 'hidden';
    const anims = [
      q('.rc-b3').animate([
        { transform: start, easing: 'cubic-bezier(.3,.7,.3,1)' },
        { transform: middle, offset: 0.36, easing: ease },
        { transform: 'translate(0px,0px) scale(1)', offset: 0.95 },
        { transform: 'translate(0px,0px) scale(1)' },
      ], o),
      q('.rc-lc').animate(turn(0.32, 0.9), o),
      q('.rc-lp').animate(turn(0.42, 1), o),
      q('.rc-close').animate([{ opacity: 0 }, { opacity: 0, offset: 0.8 }, { opacity: 1 }], o),
    ];
    try {
      anims.push(dlg.animate([{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 1 }], { ...o, pseudoElement: '::backdrop' }));
    } catch {
      // Peramban lama: latar tetap muncul tanpa animasi.
    }
    animRef.current = anims;
  }, [book, openCount]);

  // Tutup: animasi diputar mundur lebih cepat, lalu popup ditutup.
  const closeBook = () => {
    const dlg = dlgRef.current;
    if (!dlg) return;
    const anims = animRef.current;
    if (!anims.length) return dlg.close();
    if (closingRef.current) return;
    closingRef.current = true;
    anims.forEach(a => { a.updatePlaybackRate(-1.9); a.play(); });
    Promise.all(anims.map(a => a.finished)).then(() => { if (anims === animRef.current) dlg.close(); }).catch(() => {});
  };

  const onDialogClosed = () => {
    animRef.current.forEach(a => a.cancel());
    animRef.current = [];
    closingRef.current = false;
    const src = srcRef.current;
    srcRef.current = null;
    if (src) {
      src.style.visibility = '';
      src.focus({ preventScroll: true });
    }
    setBook(null);
  };

  /** Kartu data: grafik kecil, angka utama, judul, topik, dan tanggal. */
  const dataCard = (r: ResearchReport) => {
    const v = view(r);
    const rows = r.chart_data || [];
    const type = r.chart_type || 'bar';
    const key = rows.length > 1 ? rows[keyIndex(type, rows)] : null;
    return (
      <a
        href={linkTo(r.id)}
        onClick={e => open(e, r.id)}
        className="group flex h-full flex-col site-card overflow-hidden"
      >
        <span className="block h-32 bg-[#EEF3FF] px-6 pt-5 pb-4">
          {key && <ChartThumb type={type} rows={rows} />}
        </span>
        <span className="flex flex-1 flex-col p-6">
          {key && (
            <span className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-sub font-bold tracking-tight tabular-nums text-[#0A2472]">{formatter(r.unit)(key.value)}</span>
              <span className="text-xs text-slate-600">{key.label}</span>
            </span>
          )}
          <span className="mt-1.5 mb-4 block text-sm font-semibold leading-snug text-slate-800 line-clamp-3 group-hover:text-[#0A2472]">{v.title}</span>
          <span className="mt-auto flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span className="font-semibold text-blue-600">{v.category}</span>
            {v.date}
          </span>
        </span>
      </a>
    );
  };

  if (selected) {
    const v = view(selected);
    const rows = selected.chart_data || [];
    const chartType = selected.chart_type || 'bar';
    const format = formatter(selected.unit);
    const embed = selected.file_url ? embedUrl(selected.file_url) : null;
    const sorted = [...rows].sort((a, b) => b.value - a.value);
    const facts = rows.length > 1
      ? [
          ...(chartType === 'line' ? [[sorted[0] === rows[rows.length - 1] ? `${text.last}, ${text.highest.toLowerCase()}` : text.last, rows[rows.length - 1]] as const] : []),
          ...(chartType === 'line' && sorted[0] === rows[rows.length - 1] ? [] : [[text.highest, sorted[0]] as const]),
          [text.lowest, sorted[sorted.length - 1]] as const,
        ]
      : [];
    const related = reports
      .filter(r => r.type === 'data' && r.id !== selected.id)
      .sort((a, b) => Number(b.category === selected.category) - Number(a.category === selected.category))
      .slice(0, 3);
    const meta = (
      <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-600">
        <span className="font-semibold text-blue-600">{v.category}</span>
        {v.date}
      </p>
    );
    const shareButton = (
      <button
        onClick={() => share(selected.id)}
        className="site-btn site-btn-alt"
      >
        {copiedId === selected.id ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
        <span aria-live="polite">{copiedId === selected.id ? text.copied : text.share}</span>
      </button>
    );
    const back = (
      <a href={linkTo(null)} onClick={e => open(e, null)} className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-[#0A2472] hover:underline">
        <ArrowLeft className="h-4 w-4" />
        {text.back}
      </a>
    );

    if (selected.type !== 'data') {
      return (
        <section className="w-full bg-white min-h-screen pb-14">
          <div className="bg-tint">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {back}
              <div className="mt-4 grid grid-cols-[7rem_minmax(0,1fr)] sm:grid-cols-[11rem_minmax(0,1fr)] items-center gap-6 sm:gap-10">
                <Book cover={selected.cover_url} title={v.title} />
                <div>
                  <h1 className="text-section md:text-page font-extrabold text-[#0A2472] text-balance">{v.title}</h1>
                  {meta}
                  {v.description && <p className="mt-4 hidden max-w-2xl whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:block">{v.description}</p>}
                  <div className="mt-6 hidden flex-wrap gap-3 sm:flex">
                    <a href={selected.file_url || undefined} target="_blank" rel="noopener noreferrer" className="site-btn">
                      {text.open}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    {shareButton}
                  </div>
                </div>
              </div>
              <div className="sm:hidden">
                {v.description && <p className="mt-6 whitespace-pre-line text-sm leading-relaxed text-slate-700">{v.description}</p>}
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={selected.file_url || undefined} target="_blank" rel="noopener noreferrer" className="site-btn">
                    {text.open}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  {shareButton}
                </div>
              </div>
            </div>
          </div>
          {/* Browser HP umumnya tidak bisa menampilkan PDF di dalam halaman, jadi di sana cukup tombol. */}
          {embed && (
            <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
              <iframe src={embed} title={v.title} className="h-[85vh] w-full rounded-box border border-[#0A2472]/15 bg-slate-100" />
            </div>
          )}
        </section>
      );
    }

    return (
      <section className="w-full bg-white min-h-screen pt-8 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {back}
          <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <h1 className="text-section md:text-page font-extrabold text-[#0A2472] text-balance">{v.title}</h1>
              {meta}
            </div>
            <div className="shrink-0">{shareButton}</div>
          </div>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <figure className="site-card p-6 md:p-8">
              {rows.length > 1 && <ResearchChart type={chartType} rows={rows} format={format} title={v.title} />}
              <figcaption className="mt-7 border-t border-slate-200 pt-4 text-xs text-slate-600">
                {text.source}:{' '}
                {selected.source_url ? (
                  <a href={selected.source_url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline">{selected.source_name}</a>
                ) : (
                  selected.source_name
                )}
              </figcaption>
            </figure>
            <div>
              {facts.length > 0 && (
                <dl className="divide-y divide-white/15 rounded-box bg-[#0A2472] px-6 py-2 text-white">
                  {facts.map(([name, row]) => (
                    <div key={name} className="py-4">
                      <dt className="text-xs text-white/75">{name}</dt>
                      <dd className="mt-1 text-sub font-bold tracking-tight tabular-nums">{format(row.value)}</dd>
                      <dd className="text-xs text-white/75">{row.label}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>

          {v.description && <p className="mt-8 max-w-3xl whitespace-pre-line text-sm leading-relaxed text-slate-700">{v.description}</p>}
          {chartType === 'line' && (
            <details className="mt-6 text-sm">
              <summary className="cursor-pointer py-1 font-semibold text-[#0A2472]">{text.table}</summary>
              <table className="mt-3 w-full max-w-md text-left">
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={i} className="border-b border-slate-200">
                      <th scope="row" className="py-2 pr-4 font-normal text-slate-700">{r.label}</th>
                      <td className="py-2 text-right font-semibold tabular-nums text-[#0A2472]">{format(r.value)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          )}

          {related.length > 0 && (
            <div className="mt-14">
              <h2 className="text-section font-extrabold tracking-tight text-[#0A2472]">{text.related}</h2>
              <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map(r => <li key={r.id}>{dataCard(r)}</li>)}
              </ul>
            </div>
          )}
        </div>
      </section>
    );
  }

  const needle = query.trim().toLowerCase();
  const matches = (r: ResearchReport) => {
    const v = view(r);
    return `${v.title} ${v.category} ${v.description} ${(isEn && r.synopsis_en) || r.synopsis || ''}`.toLowerCase().includes(needle);
  };
  const allBooks = reports.filter(r => r.type !== 'data');
  const books = allBooks.filter(matches);
  const allData = reports.filter(r => r.type === 'data');
  const categories = [...new Set(allData.map(r => view(r).category))].sort();
  const activeCategory = categories.includes(category) ? category : '';
  const searchedData = allData.filter(matches);
  const data = searchedData.filter(r => !activeCategory || view(r).category === activeCategory);
  const popular = allData.filter(r => r.views > 0).sort((a, b) => b.views - a.views).slice(0, 5);

  // Satu tingkat rak untuk setiap topik, urut sesuai e-book terbaru di topik itu.
  const shelves: { name: string; items: ResearchReport[] }[] = [];
  books.forEach(r => {
    const name = view(r).category;
    const shelf = shelves.find(s => s.name === name);
    if (shelf) shelf.items.push(r);
    else shelves.push({ name, items: [r] });
  });

  // Satu data disorot di atas daftar: yang paling sering dibuka, atau yang terbaru.
  const spotlight = popular[0] || allData.find(r => (r.chart_data || []).length > 1);
  const spotRows = spotlight?.chart_data || [];

  const message = status === 'loading' ? text.loading : status === 'error' ? text.error : reports.length === 0 ? text.empty : '';
  const noMatch = (what: string) => (
    <p role="status" className="rounded-box border border-dashed border-[#b9c5d6] px-5 py-14 text-center text-sm text-slate-600">
      {text.noMatchIn(what, query.trim())}
    </p>
  );

  const tabs: [Tab, string, number][] = [['rak', text.tabBooks, books.length], ['data', text.tabData, searchedData.length]];
  const onTabKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const next = tab === 'rak' ? 'data' : 'rak';
    switchTab(next);
    document.getElementById(`riset-tab-${next}`)?.focus();
  };

  const bookStyle = (r: ResearchReport) => ({ '--c': bookColor(r) }) as React.CSSProperties;
  const year = (r: ResearchReport) => r.published_at?.slice(0, 4) || '';

  // Isi popup buku
  const b = book;
  const bv = b ? view(b) : null;
  const synopsis = b ? ((isEn && b.synopsis_en) || b.synopsis || '').trim() : '';
  const others = b ? allBooks.filter(x => x.id !== b.id && view(x).category === bv!.category).slice(0, 3) : [];
  const facts = (className: string) =>
    b && (year(b) || b.page_count) ? (
      <dl className={className}>
        {year(b) && <div><dt>{text.year}</dt><dd>{year(b)}</dd></div>}
        {b.page_count ? <div><dt>{text.pages}</dt><dd>{b.page_count.toLocaleString(locale)}</dd></div> : null}
      </dl>
    ) : null;
  const more = others.length > 0 && (
    <>
      <h3>{text.moreInTopic}</h3>
      <div className="rc-more">
        {others.map(x => (
          <button key={x.id} type="button" className="rc-mini" style={bookStyle(x)} onClick={() => openBook(x, null)} aria-label={view(x).title}>
            {x.cover_url ? <img src={x.cover_url} alt="" /> : view(x).title}
          </button>
        ))}
      </div>
    </>
  );

  return (
    <div className="w-full bg-white min-h-[70vh]">
      <PageHeader badge={settings[`research_page_badge_${lang}`]} title={text.title} subtitle={text.subtitle} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Pencarian sejajar tab: di laptop pencarian di kanan, di HP di atas tab. */}
        <div className="flex flex-col items-stretch gap-3.5 border-b border-[#dbe2ec] md:flex-row-reverse md:items-center md:justify-between md:gap-6">
          <label className="flex h-[46px] w-full items-center gap-3 rounded-box border border-[#9fb0c8] bg-white px-4 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-[#5b8def] md:mb-2 md:h-[42px] md:w-80">
            <Search aria-hidden="true" className="h-[18px] w-[18px] shrink-0 text-[#0A2472]" />
            <input
              type="search"
              aria-label={text.search}
              placeholder={text.search}
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="h-full min-w-0 flex-1 border-0 bg-transparent text-sm text-slate-800 placeholder-[#56647a] outline-none"
            />
          </label>
          <div role="tablist" aria-label={text.title} className="-mb-px flex gap-7" onKeyDown={onTabKey}>
            {tabs.map(([key, label, count]) => (
              <button
                key={key}
                type="button"
                role="tab"
                id={`riset-tab-${key}`}
                aria-controls={`riset-panel-${key}`}
                aria-selected={tab === key}
                tabIndex={tab === key ? 0 : -1}
                onClick={() => switchTab(key)}
                className={`border-b-[3px] px-0.5 py-3 text-sm font-semibold transition-colors cursor-pointer ${tab === key ? 'border-[#0A2472] text-[#0A2472]' : 'border-transparent text-[#56647a] hover:text-[#0A2472]'}`}
              >
                {label}{needle ? ` (${count})` : ''}
              </button>
            ))}
          </div>
        </div>

        {message ? (
          <p role="status" className="py-14 text-sm text-slate-600">{message}</p>
        ) : (
          <>
            <section id="riset-panel-rak" role="tabpanel" aria-labelledby="riset-tab-rak" hidden={tab !== 'rak'} className="pt-8 pb-16 md:pb-20">
              {shelves.length === 0 ? (
                needle ? noMatch(text.ebook) : <p role="status" className="py-6 text-sm text-slate-600">{text.noBooks}</p>
              ) : (
                shelves.map(shelf => (
                  <div key={shelf.name} className="rc-tier">
                    <div className="rc-bay">
                      {shelf.items.map(r => {
                        const v = view(r);
                        return (
                          <button
                            key={r.id}
                            type="button"
                            className="rc-book rc-face"
                            style={bookStyle(r)}
                            onClick={e => openBook(r, e.currentTarget)}
                            aria-label={[v.title, year(r)].filter(Boolean).join(', ')}
                            aria-haspopup="dialog"
                          >
                            {r.cover_url ? (
                              <img src={r.cover_url} alt="" loading="lazy" />
                            ) : (
                              <>
                                <strong className="line-clamp-6">{v.title}</strong>
                                <i>{year(r)}</i>
                              </>
                            )}
                          </button>
                        );
                      })}
                    </div>
                    <div className="rc-board">
                      <span>{shelf.name}</span>
                      <small>{text.count(shelf.items.length)}</small>
                    </div>
                  </div>
                ))
              )}
            </section>

            <section id="riset-panel-data" role="tabpanel" aria-labelledby="riset-tab-data" hidden={tab !== 'data'} className="pt-8 pb-16 md:pb-20">
              {allData.length === 0 ? (
                <p role="status" className="py-6 text-sm text-slate-600">{text.noData}</p>
              ) : needle && searchedData.length === 0 ? (
                noMatch(text.dataWord)
              ) : (
                <>
                  {spotlight && spotRows.length > 1 && !needle && (
                    <div className="site-card grid gap-6 p-6 md:grid-cols-[300px_minmax(0,1fr)] md:gap-8 md:p-8">
                      <div>
                        <p className="text-xs text-[#56647a]">
                          {[view(spotlight).category, `${spotRows[0].label}–${spotRows[spotRows.length - 1].label}`].join(' · ')}
                        </p>
                        <h2 className="mt-1 text-section font-bold text-[#0A2472] text-balance">{view(spotlight).title}</h2>
                        {view(spotlight).description && <p className="mt-2 text-sm leading-relaxed text-slate-700 line-clamp-4">{view(spotlight).description}</p>}
                        {spotlight.source_name && <p className="mt-3 text-xs text-[#56647a]">{text.source}: {spotlight.source_name}</p>}
                        <div className="mt-2 flex flex-wrap gap-x-5">
                          <button type="button" onClick={() => setShowTable(!showTable)} className="py-2 text-sm font-semibold text-[#0A2472] underline underline-offset-[3px] cursor-pointer">
                            {showTable ? text.showChart : text.showTable}
                          </button>
                          <a href={linkTo(spotlight.id)} onClick={e => open(e, spotlight.id)} className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[#0A2472] underline underline-offset-[3px]">
                            {text.openData}
                            <ArrowRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                      <div className="min-w-0">
                        {showTable ? (
                          <table className="w-full text-left text-sm">
                            <tbody>
                              {spotRows.map((row, i) => (
                                <tr key={i} className="border-b border-[#dbe2ec]">
                                  <th scope="row" className="py-2 pr-4 font-normal text-slate-700">{row.label}</th>
                                  <td className="py-2 text-right font-semibold tabular-nums text-[#0A2472]">{formatter(spotlight.unit)(row.value)}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        ) : (
                          <ResearchChart type={spotlight.chart_type || 'bar'} rows={spotRows} format={formatter(spotlight.unit)} title={view(spotlight).title} />
                        )}
                      </div>
                    </div>
                  )}

                  {categories.length > 1 && (
                    <div role="group" aria-label={text.topics} className={`flex flex-wrap gap-2 ${spotlight && !needle ? 'mt-8' : ''} mb-5`}>
                      {['', ...categories].map(c => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => { setCategory(c); setLimit(DATA_PER_PAGE); }}
                          aria-pressed={activeCategory === c}
                          className="site-chip"
                        >
                          {c || text.all}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className={`grid items-start gap-8 ${categories.length > 1 ? '' : 'mt-8'} ${popular.length > 1 ? 'lg:grid-cols-[minmax(0,1fr)_280px]' : ''}`}>
                    <div>
                      {data.length === 0 && <p role="status" className="py-4 text-sm text-slate-600">{text.noMatch}</p>}
                      <ul className={`grid gap-6 sm:grid-cols-2 ${popular.length > 1 ? '' : 'lg:grid-cols-3'}`}>
                        {data.slice(0, limit).map(r => <li key={r.id}>{dataCard(r)}</li>)}
                      </ul>
                      {data.length > limit && (
                        <div className="mt-8 text-center">
                          <button type="button" onClick={() => setLimit(limit + DATA_PER_PAGE)} className="site-btn site-btn-alt">
                            {text.more}
                          </button>
                        </div>
                      )}
                    </div>

                    {popular.length > 1 && (
                      <aside className="site-card p-6 lg:sticky lg:top-24">
                        <h3 className="text-sub font-bold text-slate-800">{text.popular}</h3>
                        <ol className="mt-3 list-decimal pl-5 text-sm">
                          {popular.map(r => (
                            <li key={r.id} className="py-1.5 pl-1">
                              <a href={linkTo(r.id)} onClick={e => open(e, r.id)} className="font-medium text-[#0A2472] hover:underline">{view(r).title}</a>
                            </li>
                          ))}
                        </ol>
                      </aside>
                    )}
                  </div>
                </>
              )}
            </section>
          </>
        )}
      </main>

      <dialog
        ref={dlgRef}
        className="rc-dlg"
        aria-label={bv?.title || text.title}
        onCancel={e => { e.preventDefault(); closeBook(); }}
        onClose={onDialogClosed}
        onClick={e => { if (e.target === dlgRef.current) closeBook(); }}
      >
        {b && bv && (
          <>
            <button type="button" className="rc-close" onClick={closeBook} aria-label={text.close}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
            <div className="rc-b3" style={bookStyle(b)}>
              <div className="rc-half">
                <div className="rc-board3" />
                <div className="rc-paper rc-isi">
                  <div className="rc-hp"><small>{bv.category}</small><h2>{bv.title}</h2></div>
                  {facts('rc-hp')}
                  {synopsis && (
                    <>
                      <h2 className="rc-pc">{text.synopsis}</h2>
                      {synopsis.split(/\n\s*\n/).map((para, i) => <p key={i}>{para.trim()}</p>)}
                    </>
                  )}
                  <div className="rc-bawah">
                    <div className="rc-act">
                      <a
                        href={linkTo(b.id)}
                        className="rc-btn"
                        onClick={e => {
                          if (e.ctrlKey || e.metaKey || e.shiftKey) return;
                          open(e, b.id);
                          dlgRef.current?.close();
                          onDialogClosed();
                        }}
                      >
                        {text.read}
                      </a>
                      <button type="button" className="rc-btn rc-alt" onClick={() => copyBookLink(b)}>
                        {bookMsg === text.copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                        {text.share}
                      </button>
                    </div>
                    <div className="rc-msg" role="status">{bookMsg}</div>
                    {more && <div className="rc-hp">{more}</div>}
                  </div>
                </div>
              </div>
              <div className="rc-leaf rc-lp">
                <div className="rc-side rc-front" />
                <div className="rc-side rc-back rc-paper rc-judul">
                  <small>{bv.category}</small>
                  <h2>{bv.title}</h2>
                  {facts('')}
                  {more && <div className="rc-bawah">{more}</div>}
                </div>
              </div>
              <div className="rc-leaf rc-lc" aria-hidden="true">
                <div className="rc-side rc-front">
                  <div className="rc-face">
                    {b.cover_url ? <img src={b.cover_url} alt="" /> : <><strong>{bv.title}</strong><i>{year(b)}</i></>}
                  </div>
                </div>
                <div className="rc-side rc-back" />
              </div>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}

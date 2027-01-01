// Alamat tiap halaman. Harus sama dengan `pages` di config/seo.php.
export type PageKey = 'home' | 'about' | 'services' | 'pricing' | 'portfolio' | 'blog' | 'research' | 'contact';

export const PAGE_PATHS: Record<PageKey, string> = {
  home: '/',
  about: '/tentang-kami',
  services: '/layanan',
  pricing: '/harga',
  portfolio: '/portofolio',
  blog: '/blog',
  research: '/riset',
  contact: '/kontak',
};

const ALIASES: Record<string, PageKey> = {
  home: 'home', beranda: 'home',
  about: 'about', tentang: 'about',
  services: 'services', service: 'services', layanan: 'services',
  media: 'services', studio: 'services', academy: 'services', insight: 'services',
  pricing: 'pricing', pricelist: 'pricing',
  portfolio: 'portfolio',
  blog: 'blog',
  research: 'research', riset: 'research',
  contact: 'contact', hubungi: 'contact',
};

const normalize = (id: string) => (id || '').replace('#', '').trim().toLowerCase();

export const pageFromId = (id: string): PageKey | null => ALIASES[normalize(id)] ?? null;

/** Tujuan tautan: halaman tersendiri, atau bagian di beranda (contoh: /#media). */
export const hrefFor = (id: string): string => {
  const page = pageFromId(id);
  return page ? PAGE_PATHS[page] : `/#${normalize(id)}`;
};

/** Lengkapi alamat web yang ditulis tanpa https:// (contoh: www.indiekraf.com). */
export const webUrl = (url: string): string =>
  /^(https?:|mailto:|tel:|\/|#)/i.test(url) ? url : `https://${url}`;

interface SeoData {
  url: string;
  notFound: boolean;
  pages: Record<string, { title: string; description: string }>;
}
const seo = (): SeoData | undefined => (window as any).__SEO__;

export const parsePath = (pathname: string): { page: PageKey | 'notfound'; articleId: string | null } => {
  const path = pathname.replace(/\/+$/, '') || '/';
  const article = path.match(/^\/blog\/(\d+)(?:-[^/]*)?$/);
  if (article) return { page: seo()?.notFound ? 'notfound' : 'blog', articleId: article[1] };
  const found = (Object.keys(PAGE_PATHS) as PageKey[]).find((key) => PAGE_PATHS[key] === path);
  return { page: found ?? 'notfound', articleId: null };
};

/** Perbarui judul, deskripsi, dan canonical saat berpindah halaman tanpa muat ulang. */
export const updateHead = (path: string, title?: string, description?: string) => {
  const data = seo();
  if (!data) return;
  data.notFound = false;
  const set = (selector: string, attr: string, value?: string) => {
    if (value) document.head.querySelector(selector)?.setAttribute(attr, value);
  };
  if (title) document.title = title;
  set('meta[name="description"]', 'content', description);
  set('link[rel="canonical"]', 'href', data.url + path);
  set('meta[property="og:url"]', 'content', data.url + path);
  set('meta[property="og:title"]', 'content', title);
  set('meta[property="og:description"]', 'content', description);
};

export const updateHeadForPage = (page: PageKey) => {
  const meta = seo()?.pages[page];
  updateHead(PAGE_PATHS[page], meta?.title, meta?.description);
};

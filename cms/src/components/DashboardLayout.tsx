import { useEffect, useState } from 'react';
import {
  BookOpen, ExternalLink, FileText, FolderOpen, Home, Info, KeyRound, Layers, LogOut, Menu, Navigation, PanelBottom, Phone, Sparkles, Tag, X,
  type LucideIcon,
} from 'lucide-react';
import Logo from '../../../web/src/components/Logo';
import type { AdminUser } from '../AdminApp';
import { useToast } from '../context/ToastContext';
import { ABOUT, BLOG, CONTACT, FOOTER, HOME, MENU, PORTFOLIO, PRICING, RESEARCH, SERVICES } from '../lib/pages';
import { ARTICLES, PACKAGES, PROJECTS, RESEARCH_ITEMS } from '../lib/records';
import { useRoute, type Route } from '../lib/route';
import { hasUnsaved } from '../lib/unsaved';
import AccountPage from '../pages/AccountPage';
import RecordPage from '../pages/RecordPage';
import StartPage from '../pages/StartPage';
import PageEditor from './PageEditor';

interface DashboardLayoutProps {
  user: AdminUser;
  onLogout: () => void;
}

const MENU_GROUPS: { title: string; items: { id: string; label: string; icon: LucideIcon }[] }[] = [
  { title: '', items: [{ id: 'start', label: 'Mulai di sini', icon: Sparkles }] },
  {
    title: 'Halaman website',
    items: [
      { id: 'home', label: 'Beranda', icon: Home },
      { id: 'about', label: 'Tentang Kami', icon: Info },
      { id: 'services', label: 'Layanan', icon: Layers },
      { id: 'pricing', label: 'Daftar Harga', icon: Tag },
      { id: 'portfolio', label: 'Portofolio', icon: FolderOpen },
      { id: 'blog', label: 'Blog', icon: FileText },
      { id: 'research', label: 'Riset', icon: BookOpen },
      { id: 'contact', label: 'Hubungi Kami', icon: Phone },
    ],
  },
  {
    title: 'Ada di semua halaman',
    items: [
      { id: 'menu', label: 'Logo dan menu', icon: Navigation },
      { id: 'footer', label: 'Ajakan dan bagian bawah', icon: PanelBottom },
    ],
  },
];

const ACCOUNT = { id: 'account', label: 'Username dan password', icon: KeyRound };
const LINK = 'flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-[15px] font-medium lg:min-h-9';

function renderPage({ page, sub }: Route) {
  switch (page) {
    case 'home': return <PageEditor key={page} page={HOME} />;
    case 'about': return <PageEditor key={page} page={ABOUT} />;
    case 'services': return <PageEditor key={page} page={SERVICES} />;
    case 'contact': return <PageEditor key={page} page={CONTACT} />;
    case 'menu': return <PageEditor key={page} page={MENU} />;
    case 'footer': return <PageEditor key={page} page={FOOTER} />;
    case 'pricing': return <RecordPage key={page} kind={PACKAGES} page={PRICING} sub={sub} />;
    case 'portfolio': return <RecordPage key={page} kind={PROJECTS} page={PORTFOLIO} sub={sub} />;
    case 'blog': return <RecordPage key={page} kind={ARTICLES} page={BLOG} sub={sub} />;
    case 'research': return <RecordPage key={page} kind={RESEARCH_ITEMS} page={RESEARCH} sub={sub} />;
    case 'account': return <AccountPage />;
    default: return <StartPage />;
  }
}

export default function DashboardLayout({ user, onLogout }: DashboardLayoutProps) {
  const { confirmDialog } = useToast();
  const route = useRoute(confirmDialog);
  const [menuOpen, setMenuOpen] = useState(false);
  const current = [...MENU_GROUPS.flatMap(g => g.items), ACCOUNT].find(i => i.id === route.page) ?? MENU_GROUPS[0].items[0];
  const linkClass = (id: string) => `${LINK} ${current.id === id ? 'bg-white text-[#0A2472]' : 'text-white hover:bg-white/10'}`;

  useEffect(() => {
    setMenuOpen(false);
    document.title = `${current.label} | CMS Indiekraf`;
  }, [route.page, route.sub]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menuOpen]);

  const logout = () =>
    hasUnsaved()
      ? confirmDialog({ title: 'Keluar tanpa menyimpan?', message: 'Yang baru kamu ubah di halaman ini hilang.', confirmText: 'Keluar', cancelText: 'Tetap di sini', onConfirm: onLogout })
      : onLogout();

  return (
    <div className="min-h-screen lg:pl-64">
      <header className="cms-dark sticky top-0 z-30 flex items-center gap-2 bg-[#0A2472] px-3 py-2 text-white lg:hidden">
        <button type="button" className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg hover:bg-white/10" aria-label="Buka menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
          <Menu className="size-6" />
        </button>
        <p className="min-w-0 truncate font-semibold">{current.label}</p>
      </header>
      {menuOpen && <div className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={() => setMenuOpen(false)} />}

      <aside className={`cms-dark fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col bg-[#0A2472] text-white lg:visible lg:w-64 lg:translate-x-0 ${menuOpen ? 'visible translate-x-0' : 'invisible -translate-x-full'} transition-[transform,visibility] duration-200`}>
        <div className="flex items-center justify-between gap-2 px-5 pt-5 pb-3">
          <Logo onDark className="h-7 w-auto" />
          <button type="button" className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg hover:bg-white/10 lg:hidden" aria-label="Tutup menu" onClick={() => setMenuOpen(false)}>
            <X className="size-5" />
          </button>
        </div>
        <nav aria-label="Menu CMS" className="dark-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-1">
          {MENU_GROUPS.map(group => (
            <div key={group.title || 'mulai'}>
              {group.title && <p className="px-3 pb-1 text-[13px] text-blue-100/80">{group.title}</p>}
              <ul>
                {group.items.map(({ id, label, icon: Icon }) => (
                  <li key={id}>
                    <a id={`nav-${id}`} href={`#${id}`} aria-current={current.id === id ? 'page' : undefined} onClick={() => setMenuOpen(false)} className={linkClass(id)}>
                      <Icon className="size-4.5 shrink-0" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="border-t border-white/15 px-3 py-2">
          <p className="truncate px-3 pb-1 text-[13px] text-blue-100/80">Masuk sebagai {user.name || user.username}</p>
          <a id="nav-account" href="#account" aria-current={current.id === 'account' ? 'page' : undefined} onClick={() => setMenuOpen(false)} className={linkClass('account')}>
            <KeyRound className="size-4.5" />
            {ACCOUNT.label}
          </a>
          <a href="/" target="_blank" rel="noopener noreferrer" className={`${LINK} hover:bg-white/10`}>
            <ExternalLink className="size-4.5" />
            Buka website
          </a>
          <button type="button" onClick={logout} className={`${LINK} hover:bg-white/10`}>
            <LogOut className="size-4.5" />
            Keluar
          </button>
        </div>
      </aside>

      <main className="mx-auto max-w-[1500px] px-4 pt-6 sm:px-6">
        {renderPage(route)}
        <div className="h-6" />
      </main>
    </div>
  );
}

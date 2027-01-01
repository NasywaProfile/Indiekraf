import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ChevronDown, Eye } from 'lucide-react';
import { fillContent, readList, type Settings } from '../../../web/src/content';
import { useToast } from '../context/ToastContext';
import { apiJson } from '../lib/api';
import { countUntranslated, hasEnglish, namesOf, tidy, type Field, type Lang, type Values } from '../lib/fields';
import type { PageContent, Section } from '../lib/pages';
import { useUnsaved } from '../lib/unsaved';
import Fields from './Fields';
import Preview from './Preview';
import { LanguagePicker, LoadError, Loading, PageTitle, SaveBar } from './PageParts';

interface PageEditorProps {
  page: PageContent;
  /** Tanpa judul halaman, kalau judulnya sudah ditampilkan di luar. */
  bare?: boolean;
  /** Dipanggil setelah tersimpan, dengan isi sebelum dan sesudahnya. */
  onSaved?: (before: Values, after: Values) => Promise<void>;
}

const BUILT_IN = fillContent(null);
const isList = (f: Field) => f.kind === 'list' || f.kind === 'photos';
const savable = (fields: Field[]) => fields.filter(f => f.kind !== 'note');

/** Isi kolom untuk formulir: daftar dibaca dari teks JSON, sisanya apa adanya. */
const toDraft = (fields: Field[], content: Settings): Values =>
  Object.fromEntries(savable(fields).flatMap(f => namesOf(f).map(name => [name, isList(f) ? readList(content, name) : content[name] ?? ''])));

const toStored = (f: Field, value: any): string => (isList(f) ? JSON.stringify(tidy(f, value)) : String(tidy(f, value)));

/** Kolom yang isinya berbeda dari yang tersimpan, siap dikirim ke server. */
const changedIn = (fields: Field[], saved: Values, draft: Values): Record<string, string> => {
  const out: Record<string, string> = {};
  for (const f of savable(fields))
    for (const name of namesOf(f)) {
      const next = toStored(f, draft[name]);
      if (next !== toStored(f, saved[name])) out[name] = next;
    }
  return out;
};

/** Mengubah tulisan, gambar, dan daftar di satu halaman website. */
export default function PageEditor({ page, bare, onSaved }: PageEditorProps) {
  const { toast, confirmDialog } = useToast();
  const fields = useMemo(() => page.sections.flatMap(s => s.fields), [page]);
  const [raw, setRaw] = useState<Settings | null>(null);
  const [draft, setDraft] = useState<Values>({});
  const [loadError, setLoadError] = useState('');
  const [lang, setLang] = useState<Lang>('id');
  const [openId, setOpenId] = useState(page.sections[0].id);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const load = async () => {
    setLoadError('');
    try {
      const settings = await apiJson<Settings>('/api/settings');
      setRaw(settings ?? {});
      setDraft(toDraft(fields, fillContent(settings)));
    } catch (err: any) {
      setLoadError(err.message);
    }
  };
  useEffect(() => {
    load();
  }, [page]);

  const saved = useMemo(() => toDraft(fields, fillContent(raw)), [raw, fields]);
  const changes = useMemo(() => (raw ? changedIn(fields, saved, draft) : {}), [raw, saved, draft, fields]);
  const content = useMemo(() => fillContent({ ...raw, ...changes }), [raw, changes]);
  const count = Object.keys(changes).length;
  useUnsaved(count > 0);

  if (loadError) return <LoadError message={loadError} onRetry={load} />;
  if (!raw) return <Loading />;

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (count === 0) return;
    setSaving(true);
    try {
      await apiJson('/api/settings', 'PUT', changes);
      const next = { ...raw, ...changes };
      setRaw(next);
      setDraft(toDraft(fields, fillContent(next)));
      toast.success('Perubahannya sudah tampil di website.', 'Tersimpan');
      await onSaved?.(saved, draft);
    } catch (err: any) {
      toast.error(err.message, 'Belum tersimpan');
    } finally {
      setSaving(false);
    }
  };
  const cancel = () =>
    confirmDialog({
      title: 'Batalkan perubahan?',
      message: 'Isinya kembali seperti terakhir kali disimpan.',
      confirmText: 'Batalkan perubahan',
      cancelText: 'Lanjut mengubah',
      onConfirm: () => setDraft(saved),
    });

  const open = page.sections.find(s => s.id === openId);
  return (
    <div className="space-y-5">
      {!bare && <PageTitle title={page.title} intro={page.intro} path={page.path} />}
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <form onSubmit={save}>
          <div className="space-y-3">
            <LanguagePicker lang={lang} onChange={setLang} />
            {page.sections.map(section => (
              <SectionCard
                key={section.id}
                section={section}
                open={openId === section.id}
                changed={Object.keys(changedIn(section.fields, saved, draft)).length > 0}
                onToggle={() => setOpenId(openId === section.id ? '' : section.id)}
              >
                {lang === 'en' && !section.fields.some(hasEnglish) ? (
                  <p className="text-sm text-slate-600">Bagian ini sama untuk kedua bahasa. Ubah lewat bahasa Indonesia.</p>
                ) : (
                  <Fields
                    fields={section.fields}
                    values={draft}
                    lang={lang}
                    fallback={name => (typeof draft[name] === 'string' ? BUILT_IN[name] : undefined)}
                    onChange={(name, update) => setDraft(old => ({ ...old, [name]: update(old[name]) }))}
                  />
                )}
              </SectionCard>
            ))}
          </div>
          <button type="button" className="cms-btn mt-4 w-full xl:hidden" onClick={() => setShowPreview(true)}>
            <Eye className="size-4.5" />
            Lihat pratinjau
          </button>
          {count > 0 && (
            <SaveBar message={`${count} perubahan belum disimpan`} untranslated={lang === 'id' ? countUntranslated(fields, saved, draft) : 0} saving={saving} onCancel={cancel} onEnglish={() => setLang('en')} />
          )}
        </form>
        <div className={showPreview ? 'fixed inset-0 z-50 xl:sticky xl:inset-auto xl:top-6 xl:z-auto xl:h-[calc(100vh-3rem)]' : 'hidden xl:sticky xl:top-6 xl:block xl:h-[calc(100vh-3rem)]'}>
          <PreviewWhenVisible force={showPreview}>
            <Preview path={page.path} settings={content} lang={lang} anchor={open?.anchor} onClose={() => setShowPreview(false)} />
          </PreviewWhenVisible>
        </div>
      </div>
    </div>
  );
}

/** Di HP, halaman pratinjau baru dimuat setelah tombolnya ditekan, supaya hemat kuota. */
function PreviewWhenVisible({ force, children }: { force: boolean; children: React.ReactNode }) {
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 1280px)').matches);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1280px)');
    const update = () => setWide(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return wide || force ? <>{children}</> : null;
}

function SectionCard({ section, open, changed, onToggle, children }: { key?: React.Key; section: Section; open: boolean; changed: boolean; onToggle: () => void; children: React.ReactNode }) {
  const card = useRef<HTMLElement>(null);
  const wasOpen = useRef(open);
  // Bagian lain yang menutup bisa membuat bagian ini terdorong ke atas layar.
  useEffect(() => {
    if (open && !wasOpen.current && card.current!.getBoundingClientRect().top < 0) card.current!.scrollIntoView();
    wasOpen.current = open;
  }, [open]);

  return (
    <section ref={card} className="cms-card">
      <h2>
        <button type="button" aria-expanded={open} onClick={onToggle} className="flex w-full cursor-pointer items-center gap-3 rounded-box px-4 py-3.5 text-left hover:bg-slate-50">
          <span className="min-w-0 flex-1">
            <span className="block text-base font-semibold text-[#0A2472]">{section.title}</span>
            <span className="mt-0.5 block text-sm font-normal text-slate-600">{section.about}</span>
          </span>
          {changed && <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-900">Diubah</span>}
          <ChevronDown className={`size-5 shrink-0 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </h2>
      {open && <div className="border-t border-[#dfe5f0] px-4 py-5">{children}</div>}
    </section>
  );
}

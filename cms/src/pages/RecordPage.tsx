import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { ArrowLeft, Plus, Search, Trash2 } from 'lucide-react';
import { fillContent, readList } from '../../../web/src/content';
import Fields, { HiddenTag, move, MoveButtons } from '../components/Fields';
import PageEditor from '../components/PageEditor';
import { LanguagePicker, LoadError, Loading, PageTitle, SaveBar } from '../components/PageParts';
import { useToast } from '../context/ToastContext';
import { apiJson } from '../lib/api';
import { countUntranslated, tidyAll, type Lang, type Values } from '../lib/fields';
import type { PageContent } from '../lib/pages';
import type { PriceGroup, RecordKind } from '../lib/records';
import { go } from '../lib/route';
import { clearUnsaved, useUnsaved } from '../lib/unsaved';

interface RecordPageProps {
  kind: RecordKind;
  page: PageContent;
  /** "" daftar, "tulisan" teks halaman, "baru" isi baru, angka untuk mengubah satu isi. */
  sub: string;
}

/** Halaman yang punya daftar isi: Blog, Portofolio, Riset, dan Daftar Harga. */
export default function RecordPage({ kind, page, sub }: RecordPageProps) {
  const { toast } = useToast();
  const [items, setItems] = useState<Values[] | null>(null);
  const [groups, setGroups] = useState<PriceGroup[]>([]);
  const [error, setError] = useState('');
  const isPricing = kind.page === 'pricing';

  const load = async () => {
    setError('');
    try {
      const [list, settings] = await Promise.all([apiJson<Values[]>(`${kind.api}/all`), isPricing ? apiJson('/api/settings') : null]);
      if (settings) setGroups(readList(fillContent(settings), 'pricing_categories_data'));
      setItems(list);
    } catch (err: any) {
      setError(err.message);
    }
  };
  useEffect(() => {
    load();
  }, [kind]);

  // Paket mengikuti nama kelompoknya. Kalau namanya diganti, paketnya ikut dipindahkan.
  const renameGroups = async (before: Values, after: Values) => {
    try {
      const plans = await apiJson<Values[]>(`${kind.api}/all`);
      for (const group of after.pricing_categories_data as PriceGroup[]) {
        const old = (before.pricing_categories_data as PriceGroup[]).find(g => g.id === group.id)?.categoryName;
        const name = group.categoryName.trim();
        if (!old || old === name) continue;
        for (const plan of plans.filter(p => p.category === old)) await apiJson(`${kind.api}/${plan.id}`, 'PUT', { ...plan, category: name });
      }
    } catch {
      toast.error('Nama kelompok tersimpan, tetapi sebagian paketnya belum ikut pindah. Buka Daftar paket lalu pilih kelompoknya lagi.');
    }
    load();
  };

  if (error) return <LoadError message={error} onRetry={load} />;
  if (!items) return <Loading />;

  if (sub === 'baru' || /^\d+$/.test(sub)) {
    const found = sub === 'baru' ? kind.blank(groups) : items.find(i => String(i.id) === sub);
    const item = found && kind.open ? kind.open(found) : found;
    if (!item) return <LoadError message={`${kind.noun} ini sudah tidak ada.`} onRetry={() => go(kind.page)} />;
    return <RecordForm key={sub} kind={kind} item={item} items={items} groups={groups} onDone={() => { clearUnsaved(); go(kind.page); load(); }} />;
  }

  const tabs = [['', kind.listLabel], ['tulisan', kind.textLabel]];
  return (
    <div className="space-y-5">
      <PageTitle title={page.title} intro={page.intro} path={page.path} />
      <div className="flex flex-wrap gap-x-6 gap-y-1 border-b border-[#cfd9ec]">
        {tabs.map(([id, label]) => (
          <a key={id} href={`#${kind.page}${id && `/${id}`}`} aria-current={sub === id ? 'page' : undefined} className={`-mb-px border-b-2 py-2.5 text-[15px] font-semibold ${sub === id ? 'border-[#0A2472] text-[#0A2472]' : 'border-transparent text-slate-600 hover:text-[#0A2472]'}`}>
            {label}
          </a>
        ))}
      </div>
      {sub === 'tulisan' ? (
        <PageEditor page={page} bare onSaved={isPricing ? renameGroups : undefined} />
      ) : (
        <RecordList kind={kind} items={items} groups={isPricing ? groups : null} onItems={setItems} onReload={load} />
      )}
    </div>
  );
}

interface RecordListProps {
  kind: RecordKind;
  items: Values[];
  groups: PriceGroup[] | null;
  onItems: (items: Values[]) => void;
  onReload: () => void;
}

function RecordList({ kind, items, groups, onItems, onReload }: RecordListProps) {
  const { toast, confirmDialog } = useToast();
  const [query, setQuery] = useState('');
  const [busy, setBusy] = useState(false);

  const words = query.trim().toLowerCase();
  const match = (i: Values) => !words || `${kind.title(i)} ${kind.detail(i)} ${i.category ?? ''}`.toLowerCase().includes(words);
  const parts = useMemo(() => {
    if (!groups) return [{ title: '', items }];
    const names = groups.map(g => g.categoryName);
    const lost = items.filter(i => !names.includes(i.category));
    return [
      ...groups.map(g => ({ title: g.categoryName, items: items.filter(i => i.category === g.categoryName) })),
      ...(lost.length ? [{ title: 'Belum masuk kelompok', lost: true, items: lost }] : []),
    ];
  }, [items, groups]);

  const reorder = async (list: Values[], from: number, to: number) => {
    const next = move(list, from, to).map((item, i) => ({ ...item, sort_order: i + 1 })) as Values[];
    const moved = next.filter(item => list.find(old => old.id === item.id)!.sort_order !== item.sort_order);
    // Posisi di layar langsung berubah, lalu disimpan satu per satu.
    const ids = new Set(list.map(i => i.id));
    let n = 0;
    onItems(items.map(i => (ids.has(i.id) ? next[n++] : i)));
    setBusy(true);
    try {
      for (const item of moved) await apiJson(`${kind.api}/${item.id}`, 'PUT', item);
    } catch (err: any) {
      toast.error(err.message, 'Urutan belum tersimpan');
      onReload();
    } finally {
      setBusy(false);
    }
  };

  const remove = (item: Values) =>
    confirmDialog({
      title: `Hapus ${kind.noun} ini?`,
      message: `"${kind.title(item)}" hilang dari website dan tidak bisa dikembalikan. Kalau hanya ingin menyembunyikan, buka lalu matikan "Tampilkan di website".`,
      confirmText: 'Hapus selamanya',
      onConfirm: async () => {
        try {
          await apiJson(`${kind.api}/${item.id}`, 'DELETE');
          onItems(items.filter(i => i.id !== item.id));
          toast.success(`${kind.title(item)} sudah dihapus.`, 'Terhapus');
        } catch (err: any) {
          toast.error(err.message, 'Belum terhapus');
        }
      },
    });

  const found = items.filter(match).length;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-56 flex-1">
          <span className="sr-only">Cari {kind.noun}</span>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-slate-500" />
          <input type="search" className="cms-input pl-10.5" placeholder={`Cari ${kind.noun}`} value={query} onChange={e => setQuery(e.target.value)} />
        </label>
        <a href={`#${kind.page}/baru`} className="cms-btn cms-btn-main">
          <Plus className="size-4.5" />
          Tambah {kind.noun}
        </a>
      </div>
      <p className="text-sm text-slate-600" role="status">
        {words ? `${found} ${kind.noun} cocok dengan "${query.trim()}".` : `${items.length} ${kind.noun}. ${busy ? 'Menyimpan urutan…' : kind.orderHelp}`}
      </p>
      {items.length === 0 && <p className="cms-card p-10 text-center text-slate-600">Belum ada {kind.noun}. Tekan "Tambah {kind.noun}" untuk membuat yang pertama.</p>}
      {parts.map(part => {
        const visible = part.items.filter(match);
        if (visible.length === 0 && (words || !part.title)) return null;
        return (
          <section key={part.title} className="space-y-2">
            {part.title && (
              <h2 className="pt-2 text-base font-semibold text-[#0A2472]">
                {part.title} <span className="font-normal text-slate-600">({part.items.length})</span>
              </h2>
            )}
            {'lost' in part && <p className="text-sm text-slate-700">Paket di bawah ini tidak tampil di website. Buka paketnya, pilih kelompoknya, lalu simpan.</p>}
            {visible.length === 0 ? (
              <p className="text-sm text-slate-600">Belum ada paket, jadi kelompok ini kosong di website.</p>
            ) : (
              <ul className="cms-card divide-y divide-slate-200">
                {visible.map((item, i) => (
                  <li key={item.id} className="flex items-center gap-1 p-2">
                    <a href={`#${kind.page}/${item.id}`} className="flex min-h-12 min-w-0 flex-1 items-center gap-3 rounded-lg px-2 py-1 hover:bg-slate-50">
                      {kind.image && <img src={item[kind.image] || '/gambar.jpg'} alt="" loading="lazy" className="hidden h-12 w-18 shrink-0 rounded-md bg-slate-100 object-cover sm:block" />}
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] leading-snug font-medium break-words text-slate-900">{kind.title(item) || 'Tanpa judul'}</span>
                        <span className="block text-sm text-slate-600">{kind.detail(item)}</span>
                      </span>
                      {!item[kind.visible] && <HiddenTag />}
                      <span className="hidden shrink-0 text-sm font-semibold text-blue-700 sm:inline">Ubah</span>
                    </a>
                    {kind.ordered && !words && <MoveButtons index={i} count={part.items.length} what={kind.title(item)} disabled={busy} onMove={to => reorder(part.items, i, to)} />}
                    <button type="button" className="cms-icon-btn hover:bg-red-50! hover:text-red-700!" aria-label={`Hapus ${kind.title(item)}`} title="Hapus" onClick={() => remove(item)}><Trash2 className="size-4.5" /></button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}

function RecordForm({ kind, item, items, groups, onDone }: { key?: React.Key; kind: RecordKind; item: Values; items: Values[]; groups: PriceGroup[]; onDone: () => void }) {
  const { toast } = useToast();
  const [draft, setDraft] = useState(item);
  const [lang, setLang] = useState<Lang>('id');
  const [saving, setSaving] = useState(false);
  const fields = useMemo(() => kind.fields(items, groups), [kind, items, groups]);
  const isNew = !item.id;
  const dirty = JSON.stringify(tidyAll(fields, draft)) !== JSON.stringify(tidyAll(fields, item));
  useUnsaved(dirty);

  const save = async (e: FormEvent) => {
    e.preventDefault();
    const ready = tidyAll(fields, draft);
    const empty = fields.find(f => 'required' in f && f.required && (!f.when || f.when(ready)) && !ready[f.id]);
    if (empty) {
      setLang('id');
      toast.warning(`Isi dulu "${empty.label}" dalam bahasa Indonesia.`, 'Belum lengkap');
      return;
    }
    const problem = kind.problem?.(ready);
    if (problem) {
      toast.warning(problem, 'Belum bisa disimpan');
      return;
    }
    setSaving(true);
    try {
      const body = { ...ready, ...(isNew && kind.ordered && { sort_order: items.length + 1 }) };
      await apiJson(isNew ? kind.api : `${kind.api}/${item.id}`, isNew ? 'POST' : 'PUT', kind.prepare ? kind.prepare(body) : body);
      toast.success(ready[kind.visible] ? 'Sudah tampil di website.' : 'Tersimpan, tetapi belum ditampilkan di website.', 'Tersimpan');
      onDone();
    } catch (err: any) {
      toast.error(err.message, 'Belum tersimpan');
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="mx-auto max-w-3xl space-y-4">
      <a href={`#${kind.page}`} className="inline-flex min-h-10 items-center gap-2 text-[15px] font-semibold text-blue-700 hover:underline">
        <ArrowLeft className="size-4.5" />
        Kembali ke daftar
      </a>
      <h1 className="text-2xl font-bold tracking-tight text-[#0A2472]">{isNew ? `Tambah ${kind.noun}` : `Ubah ${kind.noun}`}</h1>
      <LanguagePicker lang={lang} onChange={setLang} />
      {lang === 'en' && <p className="text-sm text-slate-600">Yang dibiarkan kosong akan memakai tulisan Indonesianya.</p>}
      <div className="cms-card p-4 sm:p-6">
        <Fields fields={fields} values={draft} lang={lang} onChange={(name, update) => setDraft(old => ({ ...old, [name]: update(old[name]) }))} />
      </div>
      <SaveBar
        message={dirty ? 'Ada perubahan yang belum disimpan' : isNew ? `Isi kolom di atas untuk membuat ${kind.noun} baru` : 'Belum ada yang diubah'}
        untranslated={lang === 'id' && dirty ? countUntranslated(fields, item, draft) : 0}
        saving={saving}
        canSave={dirty}
        cancelLabel="Kembali"
        onCancel={() => go(kind.page)}
        onEnglish={() => { setLang('en'); window.scrollTo(0, 0); }}
      />
    </form>
  );
}

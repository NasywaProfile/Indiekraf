import { ChevronRight, FileText, FolderOpen, Home, MessageCircle, Tag, Users } from 'lucide-react';

const TASKS = [
  { href: '#blog/baru', icon: FileText, title: 'Menulis artikel', about: 'Buat berita atau artikel baru di Blog' },
  { href: '#portfolio/baru', icon: FolderOpen, title: 'Menambah portofolio', about: 'Masukkan karya atau proyek terbaru' },
  { href: '#pricing', icon: Tag, title: 'Mengubah harga', about: 'Ganti harga, isi paket, atau tambah paket' },
  { href: '#home', icon: Home, title: 'Mengubah Beranda', about: 'Judul, foto, angka, dan tulisan di halaman pertama' },
  { href: '#footer', icon: MessageCircle, title: 'Mengganti nomor WhatsApp atau email', about: 'Kontak yang tampil di bagian bawah semua halaman' },
  { href: '#about', icon: Users, title: 'Mengubah profil dan pimpinan', about: 'Isi halaman Tentang Kami' },
];

const STEPS = [
  ['Pilih halamannya', 'Nama di menu sebelah kiri sama dengan nama halaman di website.'],
  ['Ubah isinya', 'Ketik tulisan baru atau ganti fotonya. Pratinjau menunjukkan hasilnya, tetapi website belum berubah.'],
  ['Tekan Simpan', 'Setelah disimpan, pengunjung langsung melihat isi yang baru.'],
];

export default function StartPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-[#0A2472]">Mau mengubah apa hari ini?</h1>
        <p className="mt-1 text-[15px] text-slate-600">Pilih salah satu, atau buka halamannya lewat menu.</p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2">
        {TASKS.map(({ href, icon: Icon, title, about }) => (
          <li key={href}>
            <a href={href} className="cms-card flex h-full items-center gap-4 p-4 hover:border-[#0A2472]/50 hover:bg-[#f8faff]">
              <Icon className="size-6 shrink-0 text-[#0A2472]" />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-[#0A2472]">{title}</span>
                <span className="block text-sm text-slate-600">{about}</span>
              </span>
              <ChevronRight className="size-5 shrink-0 text-slate-400" />
            </a>
          </li>
        ))}
      </ul>
      <section>
        <h2 className="text-lg font-semibold text-[#0A2472]">Cara mengubah isi website</h2>
        <ol className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-3">
          {STEPS.map(([title, about], i) => (
            <li key={title}>
              <p className="font-semibold text-slate-800">{i + 1}. {title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{about}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

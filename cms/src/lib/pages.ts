import { text, long, pair, longPair, type Field } from './fields';

export interface Section {
  id: string;
  title: string;
  /** Satu kalimat: bagian ini ada di mana, isinya apa. */
  about: string;
  /** Letaknya di halaman website, untuk menggulung pratinjau. */
  anchor: string;
  fields: Field[];
}

export interface PageContent {
  title: string;
  intro: string;
  /** Alamat halaman di website. */
  path: string;
  sections: Section[];
}

const image = (id: string, label: string, o: Partial<Extract<Field, { kind: 'image' }>> = {}): Field => ({ kind: 'image', id, label, ...o });
const icon = (id: string): Field => ({ kind: 'icon', id, label: 'Ikon' });

const TOP = '#home, .site-hero';
const headText = (key: string, badge = `${key}_page_badge`): Field[] => [
  text(badge, 'Tulisan kecil di atas judul'),
];

const WHY: [string, string][] = [
  ['integrated', 'Alasan 1'], ['datadriven', 'Alasan 2'], ['team', 'Alasan 3'],
  ['track', 'Alasan 4'], ['partner', 'Alasan 5'], ['pricing', 'Alasan 6'],
];

export const HOME: PageContent = {
  title: 'Beranda',
  intro: 'Halaman pertama yang dilihat pengunjung.',
  path: '/',
  sections: [
    {
      id: 'atas', title: 'Bagian paling atas', about: 'Judul besar dan dua tombol.', anchor: TOP,
      fields: [
        text('hero_badge', 'Tulisan kecil di atas judul'),
        text('hero_title', 'Judul besar'),
        long('hero_subtitle', 'Kalimat di bawah judul'),
        text('hero_cta_primary', 'Tulisan tombol pertama'),
        { kind: 'link', id: 'hero_cta_primary_link', label: 'Tombol pertama membuka halaman', allow: ['page'] },
        text('hero_cta_secondary', 'Tulisan tombol kedua'),
        { kind: 'link', id: 'hero_cta_secondary_link', label: 'Tombol kedua membuka halaman', allow: ['page'] },
      ],
    },
    {
      id: 'kartu', title: 'Kartu foto berjalan', about: 'Deretan foto yang bergerak di bawah tombol.', anchor: '#pillars',
      fields: [{
        kind: 'list', id: 'hero_pillars_list', label: 'Kartu', noun: 'kartu', image: 'image',
        title: (c, lang) => (lang === 'en' ? c.title_en : c.title_id) || c.title_id,
        create: () => ({ id: `kartu-${Date.now()}`, title_id: '', title_en: '', category_id: '', category_en: '', image: '', link: '#services' }),
        fields: [
          image('image', 'Foto', { fallback: '/gambar.jpg' }),
          pair('title_id', 'title_en', 'Judul'),
          pair('category_id', 'category_en', 'Keterangan di bawah judul'),
          { kind: 'link', id: 'link', label: 'Kalau diklik, buka', allow: ['page', 'web'], hash: true },
        ],
      }],
    },
    {
      id: 'tentang', title: 'Tentang Indiekraf', about: 'Cerita singkat dan foto kegiatan.', anchor: '#about',
      fields: [
        text('about_tagline', 'Tulisan kecil di atas judul'),
        text('about_title', 'Judul'),
        long('about_description', 'Cerita singkat', { rows: 7, help: 'Tekan Enter untuk membuat paragraf baru.' }),
        { kind: 'photos', id: 'about_photos_list', label: 'Foto', help: 'Kalau lebih dari satu, fotonya bergantian sendiri.' },
      ],
    },
    {
      id: 'angka', title: 'Angka pencapaian', about: 'Kotak biru berisi jumlah pengunjung, pengikut, dan lainnya.', anchor: '#stats',
      fields: [
        text('stats.badge', 'Tulisan kecil di atas judul'),
        text('stats.title', 'Judul'),
        {
          kind: 'list', id: 'stats_list_data', label: 'Angka', noun: 'angka', icon: 'iconName', max: 5,
          title: (s, lang) => `${s.value || '0'} ${(lang === 'en' && s.labelEn) || s.labelId || ''}`,
          create: () => ({ id: `angka-${Date.now()}`, iconName: 'Users', value: '', labelId: '', labelEn: '' }),
          fields: [
            { kind: 'text', id: 'value', label: 'Angka', placeholder: 'contoh: 75.000+' },
            pair('labelId', 'labelEn', 'Keterangan', { placeholder: 'contoh: Pengunjung Bulanan' }),
            icon('iconName'),
          ],
        },
        long('stats.bottom', 'Kalimat penutup'),
      ],
    },
    {
      id: 'layanan', title: 'Layanan', about: 'Judul bagian layanan di Beranda.', anchor: '#services',
      fields: [
        text('services.title', 'Judul'),
        long('services.subtitle', 'Kalimat di bawah judul'),
        { kind: 'note', id: 'ke-layanan', label: 'Nama, foto, dan isi tiap layanan diubah di halaman Layanan. Beranda ikut berubah sendiri.', go: 'services', goLabel: 'Buka Layanan' },
      ],
    },
    {
      id: 'harga', title: 'Pilihan harga', about: 'Empat kartu harga di Beranda.', anchor: '#pricing',
      fields: [
        text('pricing_hero_title', 'Judul', { help: 'Judul ini juga dipakai di halaman Daftar Harga.' }),
        long('pricing_hero_subtitle', 'Kalimat di bawah judul'),
        text('pricing.btnAll', 'Tulisan tombol ke halaman harga'),
        {
          kind: 'list', id: 'home_pricing_plans', label: 'Kartu harga', noun: 'kartu harga', max: 4,
          title: (p, lang) => `${(lang === 'en' && p.name_en) || p.name || 'Tanpa nama'}, ${p.price || 'belum ada harga'}`,
          create: () => ({ id: `plan-${Date.now()}`, name: '', name_en: '', price: '', price_en: '', subtitle: '', subtitle_en: '', badge: '', badge_en: '', is_best_value: false, bullets: [], bullets_en: [], btn_text_id: 'Pilih Paket', btn_text_en: 'Choose Package', link: 'contact' }),
          fields: [
            pair('name', 'name_en', 'Nama paket'),
            pair('price', 'price_en', 'Harga', { placeholder: 'contoh: Rp 500.000 / bulan' }),
            longPair('subtitle', 'subtitle_en', 'Penjelasan singkat', { rows: 3 }),
            { kind: 'lines', id: 'bullets', en: 'bullets_en', array: true, label: 'Yang didapat', help: 'Satu baris satu poin.' },
            { kind: 'switch', id: 'is_best_value', label: 'Tonjolkan kartu ini', on: 'Kartu berwarna biru', off: 'Kartu putih biasa' },
            pair('badge', 'badge_en', 'Label kuning', { help: 'Hanya terlihat di kartu yang ditonjolkan.', placeholder: 'contoh: BEST VALUE' }),
            pair('btn_text_id', 'btn_text_en', 'Tulisan tombol'),
            { kind: 'link', id: 'link', label: 'Tombol membuka', allow: ['whatsapp', 'web'], empty: 'WhatsApp Indiekraf' },
          ],
        },
      ],
    },
    {
      id: 'alasan', title: 'Alasan memilih Indiekraf', about: 'Enam alasan di bagian bawah Beranda.', anchor: '#why',
      fields: [
        text('why.title', 'Judul'),
        long('why.subtitle', 'Kalimat di bawah judul'),
        ...WHY.flatMap(([key, label]) => [
          text(`why.feat.${key}.title`, label),
          long(`why.feat.${key}.desc`, `Penjelasan ${label.toLowerCase()}`, { rows: 2 }),
        ]),
      ],
    },
  ],
};

export const ABOUT: PageContent = {
  title: 'Tentang Kami',
  intro: 'Profil, pimpinan, visi misi, dan legalitas.',
  path: '/tentang-kami',
  sections: [
    {
      id: 'atas', title: 'Bagian paling atas', about: 'Judul halaman dan empat fakta singkat.', anchor: TOP,
      fields: [
        ...headText('about'),
        text('about_page_title', 'Judul besar'),
        long('about_page_desc', 'Kalimat di bawah judul'),
        text('about_stat_est', 'Fakta 1: tahun berdiri'),
        text('about_stat_loc', 'Fakta 2: lokasi'),
        text('about_stat_projects', 'Fakta 3: jumlah proyek'),
        text('about_stat_clients', 'Fakta 4: jumlah klien'),
      ],
    },
    {
      id: 'foto', title: 'Deretan foto', about: 'Foto kegiatan di bawah judul.', anchor: '#about-photo',
      fields: [{ kind: 'photos', id: 'about_hero_photos', label: 'Foto', help: 'Paling pas 4 atau 5 foto. Yang tampil paling banyak lima, di HP tiga foto pertama.' }],
    },
    {
      id: 'pimpinan', title: 'Pimpinan', about: 'Foto dan keterangan para pimpinan.', anchor: '#about-leaders',
      fields: [
        text('about_leadership_tag', 'Tulisan kecil di atas judul'),
        text('about_leadership_title', 'Judul'),
        long('about_leadership_desc', 'Kalimat di bawah judul'),
        {
          kind: 'list', id: 'about_leadership_list', label: 'Orang', noun: 'orang', image: 'image',
          title: p => p.name,
          create: () => ({ name: '', initials: '', role_id: '', role_en: '', subtitle_id: '', subtitle_en: '', desc_id: '', desc_en: '', email: '', image: '' }),
          fields: [
            image('image', 'Foto', { shape: 'square', help: 'Kalau kosong, yang tampil inisial namanya.' }),
            { kind: 'text', id: 'name', label: 'Nama lengkap' },
            { kind: 'text', id: 'initials', label: 'Inisial', placeholder: 'contoh: FR' },
            pair('role_id', 'role_en', 'Jabatan'),
            pair('subtitle_id', 'subtitle_en', 'Keterangan jabatan', { help: 'Boleh kosong. Tidak ditampilkan kalau sama dengan jabatan.' }),
            { kind: 'email', id: 'email', label: 'Email' },
          ],
        },
      ],
    },
    {
      id: 'visi', title: 'Visi dan misi', about: 'Arah dan tujuan Indiekraf.', anchor: '#about-purpose',
      fields: [
        text('about_purpose_tag', 'Tulisan kecil di atas judul'),
        text('about_purpose_title', 'Judul'),
        long('about_purpose_subtitle', 'Kalimat di bawah judul'),
        text('about_vision_tag', 'Visi: tulisan kecil'),
        text('about_vision_title', 'Visi: judul'),
        long('about_vision', 'Visi: isi', { rows: 4 }),
        text('about_mission_tag', 'Misi: tulisan kecil'),
        text('about_mission_title', 'Misi: judul'),
        { kind: 'lines', id: 'about_mission_id', en: 'about_mission_en', label: 'Misi: isi', help: 'Satu baris satu poin.' },
        { kind: 'text', id: 'about_purpose_link_text', label: 'Tulisan tautan di kanan judul' },
        { kind: 'web', id: 'about_purpose_link_url', label: 'Alamat tautannya' },
      ],
    },
    {
      id: 'cara-kerja', title: 'Cara kerja', about: 'Empat cara Indiekraf bekerja.', anchor: '#about-workflow',
      fields: [
        text('about_approach_title', 'Judul'),
        long('about_approach_subtitle', 'Kalimat di bawah judul'),
        ...[1, 2, 3, 4].flatMap(n => [
          text(`about_approach_${n}_title`, `Cara ${n}`),
          long(`about_approach_${n}_desc`, `Penjelasan cara ${n}`, { rows: 2 }),
          { ...icon(`about_approach_${n}_icon`), label: `Ikon cara ${n}` } as Field,
        ]),
      ],
    },
    {
      id: 'klien', title: 'Siapa yang dilayani', about: 'Jenis klien Indiekraf.', anchor: '#about-clients',
      fields: [
        text('about_client_title', 'Judul'),
        long('about_client_subtitle', 'Kalimat di bawah judul'),
        {
          kind: 'list', id: 'about_clients_list', label: 'Jenis klien', noun: 'jenis klien', icon: 'iconName',
          title: (c, lang) => (lang === 'en' && c.title_en) || c.title_id,
          create: () => ({ title_id: '', title_en: '', desc_id: '', desc_en: '', iconName: 'Briefcase' }),
          fields: [pair('title_id', 'title_en', 'Nama'), longPair('desc_id', 'desc_en', 'Penjelasan', { rows: 2 }), icon('iconName')],
        },
      ],
    },
    {
      id: 'legal', title: 'Legalitas perusahaan', about: 'Nomor akta, NPWP, NIB, dan lainnya.', anchor: '#about-legal',
      fields: [
        text('about_legal_tag', 'Tulisan kecil di atas judul'),
        text('about_legal_title', 'Judul'),
        long('about_legal_desc', 'Kalimat di bawah judul'),
        long('about_legal_alert', 'Catatan di bawah keterangan', { rows: 2 }),
        text('about_legal_ledger_name', 'Nama perusahaan di kepala tabel'),
        {
          kind: 'list', id: 'about_legal_list', label: 'Baris tabel', noun: 'baris',
          title: (r, lang) => `${(lang === 'en' && r.label_en) || r.label_id}: ${(lang === 'en' && r.value_en) || r.value_id}`,
          create: () => ({ label_id: '', label_en: '', value_id: '', value_en: '' }),
          fields: [pair('label_id', 'label_en', 'Nama data', { placeholder: 'contoh: Nomor NPWP' }), pair('value_id', 'value_en', 'Isinya')],
        },
        text('about_legal_ledger_footer_left', 'Tulisan kiri bawah tabel'),
        text('about_legal_ledger_footer_right', 'Tulisan kanan bawah tabel', { help: 'Boleh kosong.' }),
      ],
    },
  ],
};

export const SERVICES: PageContent = {
  title: 'Layanan',
  intro: 'Semua layanan Indiekraf. Yang diubah di sini ikut berubah di Beranda.',
  path: '/layanan',
  sections: [
    {
      id: 'atas', title: 'Bagian paling atas', about: 'Judul halaman.', anchor: TOP,
      fields: [
        text('services_hero_badge', 'Tulisan kecil di atas judul'),
        text('services_hero_title', 'Judul, baris pertama'),
        text('services_hero_titleHighlight', 'Judul, baris kedua'),
        long('services_hero_subtitle', 'Kalimat di bawah judul'),
      ],
    },
    {
      id: 'daftar', title: 'Daftar layanan', about: 'Media, Studio, Academy, Insight Center, dan isinya.', anchor: '[id^="layanan-"]',
      fields: [{
        kind: 'list', id: 'services_pillars_list', label: 'Layanan', noun: 'layanan', image: 'image_url',
        title: (s, lang) => (lang === 'en' && s.title_en) || s.title,
        create: () => ({ id: `layanan-${Date.now()}`, title: '', title_en: '', tagline_id: '', tagline_en: '', subtitle_id: 'LAYANAN INDIEKRAF', subtitle_en: 'INDIEKRAF SERVICES', description_id: '', description_en: '', icon: 'Layers', image_url: '', img_tag_id: '', img_tag_en: '', cards: [{ title: '', title_en: '', description_id: '', description_en: '', list: [], list_en: [] }] }),
        fields: [
          pair('title', 'title_en', 'Nama layanan'),
          pair('tagline_id', 'tagline_en', 'Tulisan biru di atas nama'),
          pair('subtitle_id', 'subtitle_en', 'Tulisan abu-abu di bawahnya'),
          longPair('description_id', 'description_en', 'Penjelasan', { rows: 4 }),
          icon('icon'),
          image('image_url', 'Foto', { fallback: '/gambar.jpg', help: 'Fotonya tampil di Beranda dan di atas halaman Layanan.' }),
          pair('img_tag_id', 'img_tag_en', 'Label di atas foto'),
          {
            kind: 'list', id: 'cards', label: 'Isi layanan', noun: 'isi layanan',
            title: (c, lang) => (lang === 'en' && c.title_en) || c.title,
            create: () => ({ title: '', title_en: '', description_id: '', description_en: '', list: [], list_en: [] }),
            fields: [
              pair('title', 'title_en', 'Nama'),
              longPair('description_id', 'description_en', 'Penjelasan', { rows: 3 }),
              { kind: 'lines', id: 'list', en: 'list_en', array: true, label: 'Poin-poin', help: 'Satu baris satu poin. Boleh kosong.' },
            ],
          },
        ],
      }],
    },
  ],
};

export const PRICING: PageContent = {
  title: 'Daftar Harga',
  intro: 'Semua paket dan harganya.',
  path: '/harga',
  sections: [
    {
      id: 'atas', title: 'Bagian paling atas', about: 'Judul halaman.', anchor: TOP,
      fields: [
        ...headText('pricing'),
        text('pricing_hero_title', 'Judul besar', { help: 'Judul ini juga dipakai di bagian harga Beranda.' }),
        long('pricing_hero_desc', 'Kalimat di bawah judul'),
      ],
    },
    {
      id: 'kategori', title: 'Kelompok paket', about: 'Paket dikumpulkan per kelompok, misalnya Periklanan atau Pemasaran Digital.', anchor: '#pricing-list-wrapper',
      fields: [{
        kind: 'list', id: 'pricing_categories_data', label: 'Kelompok', noun: 'kelompok', icon: 'icon',
        title: (c, lang) => (lang === 'en' && c.categoryName_en) || c.categoryName,
        create: () => ({ id: `cat-${Date.now()}`, categoryName: '', categoryName_en: '', title: '', title_en: '', subtitle: '', subtitle_en: '', icon: 'Target' }),
        removeWarning: 'Paket di kelompok ini tidak tampil lagi di website sampai dipindah ke kelompok lain.',
        fields: [
          pair('categoryName', 'categoryName_en', 'Nama di tombol pilihan'),
          pair('title', 'title_en', 'Judul kelompok'),
          pair('subtitle', 'subtitle_en', 'Tulisan kecil di atas judul'),
          icon('icon'),
        ],
      }],
    },
  ],
};

export const PORTFOLIO: PageContent = {
  title: 'Portofolio',
  intro: 'Karya dan proyek yang pernah dikerjakan.',
  path: '/portofolio',
  sections: [{
    id: 'atas', title: 'Bagian paling atas', about: 'Judul halaman.', anchor: TOP,
    fields: [
      text('portfolio_hero_badge', 'Tulisan kecil di atas judul'),
      text('portfolio_hero_title', 'Judul, baris pertama'),
      text('portfolio_hero_titleHighlight', 'Judul, baris kedua'),
      long('portfolio_hero_subtitle', 'Kalimat di bawah judul'),
    ],
  }],
};

export const BLOG: PageContent = {
  title: 'Blog',
  intro: 'Artikel dan berita.',
  path: '/blog',
  sections: [
    {
      id: 'atas', title: 'Bagian paling atas', about: 'Judul halaman dan kotak pencarian.', anchor: TOP,
      fields: [
        ...headText('blog'),
        text('blog_hero_title', 'Judul besar'),
        long('blog_hero_subtitle', 'Kalimat di bawah judul'),
        text('blog_searchPlaceholder', 'Tulisan di kotak pencarian'),
      ],
    },
    {
      id: 'langganan', title: 'Kotak langganan email', about: 'Tempat pengunjung mendaftar kabar terbaru.', anchor: '#blog-newsletter',
      fields: [
        text('blog_newsletter_badge', 'Tulisan kecil di atas judul'),
        text('blog_newsletter_title', 'Judul'),
        long('blog_newsletter_desc', 'Penjelasan'),
        text('blog_newsletter_placeholder', 'Tulisan di kotak email'),
        { kind: 'email', id: 'email_destination_newsletter', label: 'Pendaftar dikirim ke email', help: 'Email yang menerima kabar setiap ada pendaftar baru.' },
      ],
    },
    {
      id: 'rilis', title: 'Kotak kirim rilis pers', about: 'Tempat pengunjung mengirim berita mereka.', anchor: '#blog-press',
      fields: [
        text('blog_press_badge', 'Tulisan kecil di atas judul'),
        text('blog_press_title', 'Judul'),
        long('blog_press_desc', 'Penjelasan'),
        text('blog_press_btn', 'Tulisan tombol'),
        { kind: 'email', id: 'email_destination_press_release', label: 'Rilis pers dikirim ke email' },
      ],
    },
  ],
};

export const RESEARCH: PageContent = {
  title: 'Riset',
  intro: 'E-book dan data industri kreatif.',
  path: '/riset',
  sections: [{
    id: 'atas', title: 'Bagian paling atas', about: 'Judul halaman.', anchor: TOP,
    fields: [...headText('research'), text('research_page_title', 'Judul besar'), long('research_page_subtitle', 'Kalimat di bawah judul')],
  }],
};

export const CONTACT: PageContent = {
  title: 'Hubungi Kami',
  intro: 'Alamat, jam buka, dan formulir pesan.',
  path: '/kontak',
  sections: [
    {
      id: 'atas', title: 'Bagian paling atas', about: 'Judul halaman.', anchor: TOP,
      fields: [
        text('contact_hero_badge', 'Tulisan kecil di atas judul'),
        text('contact_hero_title', 'Judul besar'),
        long('contact_hero_subtitle', 'Kalimat di bawah judul'),
      ],
    },
    {
      id: 'info', title: 'Alamat, email, dan jam buka', about: 'Kotak informasi di sebelah kiri.', anchor: '#contact-info',
      fields: [
        text('contact_rep_label', 'Tulisan kecil di atas judul'),
        text('contact_rep_title', 'Judul'),
        long('contact_rep_subtitle', 'Kalimat di bawah judul'),
        text('contact_office_label', 'Alamat: tulisan kecil'),
        text('contact_office_name', 'Alamat: nama gedung'),
        long('contact_address', 'Alamat: lengkap', { rows: 2 }),
        image('contact_maps_image', 'Gambar peta', { fallback: '/maps.png' }),
        { kind: 'web', id: 'contact_maps_embed', label: 'Tautan Google Maps', help: 'Buka lokasinya di Google Maps, pilih Bagikan, lalu salin tautannya ke sini.' },
        text('contact_email_label', 'Email: tulisan kecil'),
        { kind: 'email', id: 'contact_email', label: 'Email yang tampil' },
        text('contact_hours_label', 'Jam buka: tulisan kecil'),
        text('contact_hours_val', 'Jam buka', { placeholder: 'contoh: Senin - Jumat 09.00 - 16.00 WIB' }),
      ],
    },
    {
      id: 'formulir', title: 'Formulir pesan', about: 'Formulir yang diisi pengunjung di sebelah kanan.', anchor: '#contact-form',
      fields: [
        { kind: 'email', id: 'email_destination_contact', label: 'Pesan dikirim ke email', help: 'Email yang menerima isi formulir dari pengunjung.' },
        text('contact_form_badge', 'Tulisan kecil di atas judul'),
        text('contact_form_title', 'Judul'),
        long('contact_form_sub', 'Kalimat di bawah judul'),
        text('contact_form_label_name', 'Nama: judul kotak'),
        text('contact_form_placeholder_name', 'Nama: contoh isian'),
        text('contact_form_label_email', 'Email: judul kotak'),
        text('contact_form_placeholder_email', 'Email: contoh isian'),
        text('contact_form_label_wa', 'WhatsApp: judul kotak'),
        text('contact_form_placeholder_wa', 'WhatsApp: contoh isian'),
        text('contact_form_label_service', 'Layanan: judul kotak'),
        text('contact_service_1', 'Layanan: pilihan 1'),
        text('contact_service_2', 'Layanan: pilihan 2'),
        text('contact_service_3', 'Layanan: pilihan 3'),
        text('contact_service_4', 'Layanan: pilihan 4'),
        text('contact_form_label_detail', 'Isi pesan: judul kotak'),
        text('contact_form_btn', 'Tulisan tombol kirim'),
      ],
    },
  ],
};

const footerLinks = (id: string, label: string): Field => ({
  kind: 'list', id, label, noun: 'tautan',
  title: (l, lang) => (lang === 'en' && l.label_en) || l.label_id,
  create: () => ({ id: String(Date.now()), label_id: '', label_en: '', url: 'home' }),
  fields: [pair('label_id', 'label_en', 'Tulisan'), { kind: 'link', id: 'url', label: 'Membuka', allow: ['page', 'web'] }],
});

export const MENU: PageContent = {
  title: 'Logo dan menu',
  intro: 'Bagian paling atas yang sama di semua halaman.',
  path: '/',
  sections: [
    {
      id: 'logo', title: 'Logo', about: 'Logo di pojok kiri atas.', anchor: 'nav',
      fields: [image('site_logo_url', 'Logo', { shape: 'logo', fallback: '/logo-full.png', help: 'Pakai gambar PNG dengan latar transparan.' })],
    },
    {
      id: 'menu', title: 'Menu', about: 'Nama menu, urutan, dan mana yang ditampilkan.', anchor: 'nav',
      fields: [{
        kind: 'list', id: 'navbar_menu_items', label: 'Menu', noun: 'menu', fixed: true, visible: 'active',
        title: (m, lang) => (lang === 'en' && m.labelEn) || m.labelId,
        help: 'Hubungi Kami selalu menjadi tombol di ujung kanan.',
        fields: [pair('labelId', 'labelEn', 'Nama menu'), { kind: 'switch', id: 'active', label: 'Tampilkan di menu', on: 'Tampil', off: 'Disembunyikan' }],
      }],
    },
    {
      id: 'bahasa', title: 'Pilihan bahasa', about: 'Tombol ganti bahasa di kanan atas.', anchor: 'nav',
      fields: [{
        kind: 'list', id: 'navbar_languages', label: 'Bahasa', noun: 'bahasa', fixed: true, visible: 'active',
        title: l => `${l.code === 'en' ? 'Inggris' : 'Indonesia'} (${l.label})`,
        fields: [{ kind: 'text', id: 'label', label: 'Tulisan di tombol' }, { kind: 'switch', id: 'active', label: 'Tampilkan bahasa ini', on: 'Tampil', off: 'Disembunyikan' }],
      }],
    },
  ],
};

export const FOOTER: PageContent = {
  title: 'Ajakan dan bagian bawah',
  intro: 'Kotak ajakan dan bagian paling bawah yang sama di semua halaman.',
  path: '/',
  sections: [
    {
      id: 'ajakan', title: 'Kotak ajakan', about: 'Kotak biru dengan tombol email dan WhatsApp.', anchor: '#cta-container',
      fields: [
        text('cta_badge', 'Tulisan kecil di atas judul'),
        text('cta_title', 'Judul'),
        long('cta_subtitle', 'Kalimat di bawah judul'),
        text('cta_email', 'Tulisan tombol email'),
        { kind: 'email', id: 'cta_email_url', label: 'Tombol email mengirim ke', help: 'Kalau kosong, memakai email di tulisan tombol.' },
        text('cta_whatsapp', 'Tulisan tombol WhatsApp'),
        { kind: 'whatsapp', id: 'cta_whatsapp_url', label: 'Nomor WhatsApp' },
      ],
    },
    {
      id: 'profil', title: 'Logo dan media sosial', about: 'Kolom paling kiri di bagian bawah.', anchor: '#footer',
      fields: [
        image('footer_logo', 'Logo', { shape: 'logo', fallback: '/logo-full.png', help: 'Kalau kosong, memakai logo yang sama dengan menu atas.' }),
        long('footer_desc', 'Kalimat di bawah logo'),
        { kind: 'web', id: 'social_facebook', label: 'Facebook' },
        { kind: 'web', id: 'social_instagram', label: 'Instagram' },
        { kind: 'web', id: 'social_twitter', label: 'X (Twitter)' },
        { kind: 'web', id: 'social_youtube', label: 'YouTube' },
        { kind: 'web', id: 'social_linkedin', label: 'LinkedIn' },
      ],
    },
    {
      id: 'tautan', title: 'Daftar tautan', about: 'Dua kolom tautan di tengah.', anchor: '#footer',
      fields: [
        text('footer_col_layanan', 'Kolom pertama: judul'),
        footerLinks('footer_layanan_links', 'Kolom pertama: tautan'),
        text('footer_col_links', 'Kolom kedua: judul'),
        footerLinks('footer_quick_links', 'Kolom kedua: tautan'),
      ],
    },
    {
      id: 'kontak', title: 'Kontak dan hak cipta', about: 'Kolom paling kanan dan baris terakhir.', anchor: '#footer',
      fields: [
        text('footer_col_contact', 'Judul kolom'),
        { kind: 'email', id: 'footer_contact_email', label: 'Email' },
        { kind: 'text', id: 'footer_contact_wa', label: 'Nomor WhatsApp yang tampil' },
        { kind: 'text', id: 'footer_contact_web', label: 'Alamat website yang tampil' },
        text('footer_wa', 'Tulisan tombol WhatsApp'),
        { kind: 'whatsapp', id: 'footer_wa_url', label: 'Tombol WhatsApp menghubungi nomor' },
        text('footer_copyright', 'Tulisan hak cipta', { help: 'Tahunnya berganti sendiri.' }),
        text('footer_location', 'Lokasi di pojok kanan bawah'),
      ],
    },
  ],
};

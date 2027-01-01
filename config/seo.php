<?php

/*
|--------------------------------------------------------------------------
| SEO
|--------------------------------------------------------------------------
| Satu-satunya tempat untuk mengubah alamat, judul, dan deskripsi tiap
| halaman. Setelah mengubah file ini: php artisan config:clear
*/

return [
    // Alamat resmi situs (tanpa garis miring di akhir).
    'url' => rtrim(env('SEO_URL', 'https://indiekraf.co.id'), '/'),
    'site_name' => 'Indiekraf',
    'og_image' => '/og-image.png',

    // Isi dari Google Search Console (metode "Tag HTML", hanya nilai content).
    'google_site_verification' => env('GOOGLE_SITE_VERIFICATION'),

    'organization' => [
        'legal_name' => 'PT Indiekraf Indonesia Digital Kreatif',
        'founded' => '2018',
        'phone' => '+6282337576338',
        'street' => 'Jl. Jenderal Basuki Rahmat No. 7-9, Kauman, Kec. Klojen',
        'city' => 'Kota Malang',
        'region' => 'Jawa Timur',
        'postal_code' => '65119',
    ],

    // Kunci dan path harus sama dengan web/src/routes.ts.
    'pages' => [
        'home' => [
            'path' => '/',
            'label' => 'Beranda',
            'title' => 'Indiekraf: Agensi & Media Ekonomi Kreatif di Malang',
            'description' => 'Indiekraf membantu bisnis, kampus, dan pemerintah lewat media, branding, website & aplikasi, pelatihan, sertifikasi BNSP, serta riset industri kreatif.',
        ],
        'about' => [
            'path' => '/tentang-kami',
            'label' => 'Tentang Kami',
            'title' => 'Tentang Indiekraf: Media & Agensi Kreatif Sejak 2018',
            'description' => 'Kenali Indiekraf, media ekonomi kreatif dan agensi digital asal Malang yang berdiri sejak 2018: visi, misi, tim, dan legalitas perusahaan.',
        ],
        'services' => [
            'path' => '/layanan',
            'label' => 'Layanan',
            'title' => 'Jasa Website, Branding, Marketing & Pelatihan | Indiekraf',
            'description' => 'Layanan Indiekraf: pembuatan website dan aplikasi, UI/UX, branding, digital marketing, siaran pers, workshop, sertifikasi BNSP, hingga riset kreatif.',
        ],
        'pricing' => [
            'path' => '/harga',
            'label' => 'Daftar Harga',
            'title' => 'Harga Jasa Website, Desain & Media Sosial | Indiekraf',
            'description' => 'Daftar harga jasa Indiekraf: pembuatan website, aplikasi, UI/UX, branding, kelola media sosial, event, pelatihan, dan sertifikasi BNSP.',
        ],
        'portfolio' => [
            'path' => '/portofolio',
            'label' => 'Portofolio',
            'title' => 'Portofolio Website, Dashboard & Aplikasi | Indiekraf',
            'description' => 'Hasil kerja Indiekraf untuk pemerintah, kampus, dan perusahaan: smart tourism, dashboard, sistem informasi, marketplace, dan konten media sosial.',
        ],
        'blog' => [
            'path' => '/blog',
            'label' => 'Blog',
            'title' => 'Blog Desain, Branding & Digital Marketing | Indiekraf',
            'description' => 'Artikel Indiekraf tentang ekonomi kreatif, desain, UI/UX, branding, media sosial, dan transformasi digital untuk UMKM dan pelaku kreatif.',
        ],
        'research' => [
            'path' => '/riset',
            'label' => 'Research Center',
            'title' => 'Research Center: Riset Industri Kreatif | Indiekraf',
            'description' => 'Riset dan data industri kreatif Indonesia dari Indiekraf: e-book yang bisa langsung dibaca dan data statistik dalam bentuk grafik.',
        ],
        'contact' => [
            'path' => '/kontak',
            'label' => 'Hubungi Kami',
            'title' => 'Hubungi Indiekraf Malang: Konsultasi & Proposal',
            'description' => 'Konsultasikan kebutuhan website, branding, konten, pelatihan, atau event Anda dengan tim Indiekraf di Malang lewat WhatsApp, email, atau formulir.',
        ],
    ],

    // Alamat alternatif yang dialihkan permanen (301) ke halaman resmi.
    'aliases' => [
        '/beranda' => 'home', '/about' => 'about', '/services' => 'services',
        '/pricing' => 'pricing', '/daftar-harga' => 'pricing',
        '/portfolio' => 'portfolio', '/research' => 'research', '/contact' => 'contact', '/hubungi-kami' => 'contact',
    ],
];

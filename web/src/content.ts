/**
 * Satu-satunya tempat teks dan daftar bawaan website.
 *
 * Website dan CMS sama-sama memanggil fillContent(), jadi kolom di CMS selalu berisi
 * persis seperti yang tampil di website, termasuk teks yang belum pernah disimpan.
 */
export type Settings = Record<string, string>;

/** Teks dua bahasa. Tersimpan sebagai `<kunci>_id` dan `<kunci>_en`. */
export const TEXTS: Record<string, [id: string, en: string]> = {
  hero_badge: [
    "INDIEKRAF MEDIA & KREATIF",
    "INDIEKRAF MEDIA & CREATIVE",
  ],
  hero_title: [
    "Kolaborasi Kreatif untuk Mengembangkan Bisnis Anda",
    "Creative Collaboration to Grow Your Business",
  ],
  hero_subtitle: [
    "Indiekraf hadir membantu pertumbuhan ekonomi & industri kreatif di Indonesia melalui media terintegrasi, agensi kreatif berbasis proyek, riset, dan pelatihan SDM profesional.",
    "Indiekraf is here to help economic & creative industry growth in Indonesia through integrated media, project-based creative agency, research, and professional training.",
  ],
  hero_cta_primary: [
    "Pelajari Layanan",
    "Explore Services",
  ],
  hero_cta_secondary: [
    "Tentang Kami",
    "About Us",
  ],
  about_tagline: [
    "TENTANG INDIEKRAF",
    "ABOUT INDIEKRAF",
  ],
  about_title: [
    "Mendorong Ekosistem Kreatif Indonesia ke Tingkat Dunia",
    "Empowering Indonesia's Creative Ecosystem to the World Stage",
  ],
  about_description: [
    "Berdiri sejak tahun 2018, Indiekraf Indonesia merupakan portal media yang menitikberatkan pada ekonomi dan industri kreatif di Indonesia. Kami hadir secara independen dan berperan sebagai penyambung informasi penting dalam menggambarkan perkembangan ekonomi dan industri kreatif, mencakup pelaku utama, acara, tips & trik, opini, pengembangan komunitas, edukasi, hingga kebijakan publik.",
    "Indiekraf is a creative & digital agency present since 2018 in Malang — helping Indonesian businesses, institutions, and brands grow sustainably in the digital era.",
  ],
  "stats.badge": [
    "Data Jangkauan dan Kredibilitas Kami",
    "OUR REACH AND CREDIBILITY DATA",
  ],
  "stats.title": [
    "Ratusan Bisnis & Institusi Sudah Tumbuh Bersama Kami.",
    "Hundreds of Businesses & Institutions Have Grown With Us.",
  ],
  "stats.bottom": [
    "Dari startup lokal hingga kampus ternama — kami hadir sebagai mitra kreatif yang dapat diandalkan untuk mendorong pertumbuhan bisnis Anda.",
    "From local startups to top universities — we are your reliable creative partner for growth.",
  ],
  "services.title": [
    "Layanan & Ekosistem Kami",
    "Our Services & Ecosystem",
  ],
  "services.subtitle": [
    "Kami menghadirkan empat pilar utama untuk mendukung perjalanan transformasi digital bisnis Anda.",
    "We present four main pillars to support your business digital transformation journey.",
  ],
  pricing_hero_title: [
    "Pilih paket bangun lebih cerdas",
    "Pick a plan build smarter",
  ],
  pricing_hero_subtitle: [
    "Harga transparan, hasil nyata. Pilih paket yang sesuai kebutuhan bisnis Anda.",
    "Select the ideal package according to your business scale and digital growth target.",
  ],
  "pricing.btnAll": [
    "Lihat Harga Lengkap",
    "View Full Price List",
  ],
  "why.title": [
    "Partner Kreatif Tepercaya untuk Pertumbuhan Berkelanjutan",
    "Why Choose Indiekraf?",
  ],
  "why.subtitle": [
    "Partner kolaboratif yang memahami kebutuhan bisnis dan menghasilkan solusi digital yang terukur",
    "Collaborative partner understanding business needs and delivering measurable digital solutions",
  ],
  "why.feat.integrated.title": [
    "Solusi Terintegrasi",
    "Integrated Solutions",
  ],
  "why.feat.integrated.desc": [
    "Dari strategi hingga eksekusi — setiap layanan yang Anda butuhkan berada dalam satu ekosistem yang terhubung, dibangun untuk hasil nyata.",
    "From strategy to execution — every service you need is within one connected ecosystem, built for real results.",
  ],
  "why.feat.datadriven.title": [
    "Pendekatan Berbasis Data",
    "Data-Driven Approach",
  ],
  "why.feat.datadriven.desc": [
    "Setiap keputusan didukung oleh analisis, memastikan investasi Anda menghasilkan ROI yang terukur dan dapat dilacak.",
    "Every decision is backed by analytics, ensuring your investment yields measurable and trackable ROI.",
  ],
  "why.feat.team.title": [
    "Tim Profesional",
    "Professional Team",
  ],
  "why.feat.team.desc": [
    "Tim berpengalaman di bidang pemasaran digital, desain, pengembangan, dan konsultasi — siap untuk menangani setiap permintaan.",
    "An experienced team in digital marketing, design, development, and consulting — ready to handle any requests.",
  ],
  "why.feat.track.title": [
    "Rekam Jejak Terbukti",
    "Proven Track Record",
  ],
  "why.feat.track.desc": [
    "Mulai dari UKM lokal hingga lembaga pemerintah — klien yang telah tumbuh bersama kami terus kembali.",
    "From local SMBs to government agencies — clients who have grown with us keep coming back.",
  ],
  "why.feat.partner.title": [
    "Partner, Bukan Vendor",
    "Partner, Not Vendor",
  ],
  "why.feat.partner.desc": [
    "Bukan sekadar vendor. Kami adalah mitra kreatif yang berkomitmen pada pertumbuhan Bisnis Anda.",
    "Not just a vendor. We are a creative partner committed to your business growth.",
  ],
  "why.feat.pricing.title": [
    "Harga Transparan",
    "Transparent Pricing",
  ],
  "why.feat.pricing.desc": [
    "Harga transparan, paket fleksibel — dirancang agar sesuai dengan anggaran Anda.",
    "Transparent pricing, flexible packages — tailored to fit your budget.",
  ],
  cta_badge: [
    "Mari Bekerja Sama",
    "Let's work together",
  ],
  cta_title: [
    "Siap Membangun Sesuatu yang Luar Biasa?",
    "Ready to Build Something Great?",
  ],
  cta_subtitle: [
    "Hubungi Tim Indiekraf untuk Konsultasi Layanan, Permintaan Proposal, dan Estimasi Biaya.",
    "Contact Indiekraf Team for Service Consultation, Proposal Requests, and Cost Estimates.",
  ],
  cta_email: [
    "fikar@indiekraf.com",
    "fikar@indiekraf.com",
  ],
  cta_whatsapp: [
    "Chat WhatsApp",
    "Chat via WhatsApp",
  ],
  footer_desc: [
    "Berangkat dari pemahaman mendalam terhadap kebutuhan klien, Indiekraf hadir sebagai partner kolaboratif, bukan sekadar vendor.",
    "Connecting the creative, media, agency, research, and academy ecosystem in Indonesia.",
  ],
  footer_col_layanan: [
    "Layanan",
    "Services",
  ],
  footer_col_links: [
    "Tautan Langsung",
    "Quick Links",
  ],
  footer_col_contact: [
    "Kontak",
    "Contact",
  ],
  footer_wa: [
    "Chat WhatsApp",
    "Chat WhatsApp",
  ],
  footer_copyright: [
    "Hak Cipta Dilindungi.",
    "All rights reserved.",
  ],
  footer_location: [
    "Malang, Jawa Timur, Indonesia",
    "Malang, East Java, Indonesia",
  ],
  about_page_title: [
    "Berangkat dari pemahaman, bukan sekadar eksekusi.",
    "Built on deep understanding, not just execution.",
  ],
  about_page_desc: [
    "Indiekraf adalah creative & digital agency yang hadir sejak 2018 di Malang — membantu bisnis, institusi, dan brand Indonesia tumbuh secara berkelanjutan di era digital.",
    "Indiekraf is a creative & digital agency based in Malang since 2018 — helping Indonesian businesses, institutions, and brands grow sustainably in the digital era.",
  ],
  about_stat_est: [
    "Est. 2018",
    "Est. 2018",
  ],
  about_stat_loc: [
    "Malang, Jawa Timur",
    "Malang, East Java",
  ],
  about_stat_projects: [
    "100+ Proyek",
    "100+ Projects",
  ],
  about_stat_clients: [
    "100+ Klien",
    "100+ Clients",
  ],
  about_leadership_tag: [
    "BOARD OF DIRECTORS",
    "BOARD OF DIRECTORS",
  ],
  about_leadership_title: [
    "Tim Kepemimpinan",
    "Leadership Team",
  ],
  about_leadership_desc: [
    "Para profesional kreatif di balik arah strategis Indiekraf Indonesia.",
    "The creative minds driving the strategic vision of Indiekraf Indonesia.",
  ],
  about_purpose_tag: [
    "ARAH & TUJUAN",
    "PURPOSE & VALUES",
  ],
  about_purpose_title: [
    "Arah yang Kami Tuju",
    "Where We Are Headed",
  ],
  about_purpose_subtitle: [
    "Panduan strategis dalam menggerakkan ekosistem industri kreatif nasional.",
    "Strategic guidance in driving the creative industry ecosystem.",
  ],
  about_vision_tag: [
    "VISI KAMI",
    "OUR VISION",
  ],
  about_vision_title: [
    "Apa yang Kami Impikan",
    "What We Envision",
  ],
  about_vision: [
    "Menjadi landasan utama sebagai sumber informasi independen terkemuka yang menyajikan berbagai info relevan mengenai Ekonomi Kreatif dan sektor pariwisata secara akurat & berdampak.",
    "To become the premier cornerstone and independent information hub delivering accurate, impactful insights on the Creative Economy and tourism sector.",
  ],
  about_mission_tag: [
    "MISI KAMI",
    "OUR MISSION",
  ],
  about_mission_title: [
    "Bagaimana Kami Melangkah",
    "How We Step Forward",
  ],
  about_mission: [
    "Menghadirkan konten berbasis best practice industri kreatif.\nInovasi platform digital pendukung produktivitas bisnis.\nMembangun kemitraan erat bersama komunitas & instansi strategis.",
    "Delivering content based on creative industry best practices.\nInnovative digital platforms supporting business productivity.\nBuilding robust partnerships with communities & strategic institutions.",
  ],
  about_legal_tag: [
    "LEGALITAS PERUSAHAAN",
    "COMPANY LEGALITY",
  ],
  about_legal_title: [
    "Beroperasi Secara Resmi & Transparan.",
    "Operating Officially & Transparently.",
  ],
  about_legal_desc: [
    "Indiekraf beroperasi sebagai badan usaha resmi yang terdaftar dan di bawah legalitas penuh, sehingga setiap kemitraan berjalan dengan landasan hukum yang kuat dan kepercayaan yang terjaga.",
    "Indiekraf operates as a fully registered and legal business entity, ensuring every partnership is built on solid legal ground and preserved trust.",
  ],
  about_legal_alert: [
    "Semua dokumen legalitas tersedia dan dapat diverifikasi secara transparan untuk kerja sama resmi.",
    "All legal documents are available and fully verifiable for official collaborations.",
  ],
  about_legal_ledger_name: [
    "PT INDIEKRAF INDONESIA DIGITAL KREATIF",
    "PT INDIEKRAF INDONESIA DIGITAL KREATIF",
  ],
  about_legal_ledger_footer_left: [
    "ISSUED BY REPUBLIC OF INDONESIA",
    "ISSUED BY REPUBLIC OF INDONESIA",
  ],
  about_legal_ledger_footer_right: [
    "",
    "",
  ],
  about_approach_title: [
    "Pendekatan Kami",
    "Our Approach",
  ],
  about_approach_subtitle: [
    "Setiap proyek dimulai dari pemahaman mendalam, bukan asumsi. Begini cara kami bekerja.",
    "Every project starts with a deep understanding, never assumptions. Here is how we work.",
  ],
  about_approach_1_title: [
    "Business-driven",
    "Business-driven",
  ],
  about_approach_1_desc: [
    "Setiap keputusan desain dan teknologi selalu dikaitkan dengan tujuan bisnis klien.",
    "Every design and technology decision is aligned directly with our client's business goals.",
  ],
  about_approach_2_title: [
    "User-centered",
    "User-centered",
  ],
  about_approach_2_desc: [
    "Pengalaman pengguna menjadi inti dari setiap produk yang kami kembangkan.",
    "User experience remains at the core of every digital product we develop.",
  ],
  about_approach_3_title: [
    "Agile & Adaptive",
    "Agile & Adaptive",
  ],
  about_approach_3_desc: [
    "Fleksibel terhadap perubahan kebutuhan dan cepat beradaptasi dengan dinamika pasar.",
    "Flexible to evolving needs and quick to pivot in dynamic market environments.",
  ],
  about_approach_4_title: [
    "Quality-oriented",
    "Quality-oriented",
  ],
  about_approach_4_desc: [
    "Menjaga standar kualitas tinggi dari sisi desain, performa, dan keberlanjutan sistem.",
    "Upholding high-quality standards in design, performance, and system sustainability.",
  ],
  about_client_title: [
    "Siapa yang Kami Layani?",
    "Who We Serve",
  ],
  about_client_subtitle: [
    "Indiekraf hadir untuk berbagai skala bisnis dan jenis institusi — dari startup lokal hingga korporasi nasional.",
    "Indiekraf serves various business scales and institutions — from local startups to national corporations.",
  ],
  services_hero_badge: [
    "INDIEKRAF MEDIA & KREATIF | LAYANAN",
    "INDIEKRAF MEDIA & CREATIVE | SERVICES",
  ],
  services_hero_title: [
    "Layanan Terbaik untuk",
    "The Best Services for",
  ],
  services_hero_titleHighlight: [
    "Pertumbuhan Bisnis Anda",
    "Your Business Growth",
  ],
  services_hero_subtitle: [
    "Kami mengintegrasikan riset data, pengembangan SDM unggul, agensi kreatif modern, dan penerbitan media tepercaya untuk menghadirkan solusi transformasi bisnis yang berkelanjutan.",
    "We integrate data research, outstanding talent development, modern creative agency, and trusted media publishing to deliver sustainable business transformation solutions.",
  ],
  pricing_hero_desc: [
    "Pilih paket yang sesuai dengan visi Anda, dirancang untuk solo founder, tim yang berkembang pesat, dan agensi SaaS modern.",
    "Choose a plan that scales with your vision built for solo founders, fast growing teams and modern SaaS agencies.",
  ],
  portfolio_hero_badge: [
    "PORTOFOLIO KAMI",
    "OUR PORTFOLIO",
  ],
  portfolio_hero_title: [
    "Karya Kreatif Indiekraf",
    "Indiekraf Creative Works",
  ],
  portfolio_hero_titleHighlight: [
    "Project & Portofolio",
    "Project & Portfolio",
  ],
  portfolio_hero_subtitle: [
    "Menelusuri jejak transformasi digital, perancangan identitas brand eksklusif, riset strategis, serta aktivasi ekosistem kreatif yang telah kami tuntaskan bersama berbagai klien istimewa.",
    "Tracing the footsteps of digital transformation, exclusive brand identity design, strategic research, and creative ecosystem activation that we have completed with various special clients.",
  ],
  blog_hero_title: [
    "Katalog Artikel, Riset & Inspirasi Ekosistem Kreatif",
    "Article Catalog, Research & Creative Ecosystem Inspiration",
  ],
  blog_hero_subtitle: [
    "Temukan berita industri digital terbaru, analisis trend ekonomi kreatif, tips praktis pertumbuhan bisnis, serta ulasan mendalam komunitas lokal di Indonesia.",
    "Discover the latest digital industry news, creative economy trend analysis, practical business growth tips, and in-depth reviews of local communities in Indonesia.",
  ],
  blog_newsletter_badge: [
    "KIRIM INSIGHT",
    "SEND INSIGHT",
  ],
  blog_newsletter_title: [
    "Dapatkan Insight Terkurasi Langsung ke Email",
    "Get Curated Insights Directly to Your Email",
  ],
  blog_newsletter_desc: [
    "Rangkuman riset tren industri kreatif, tips bisnis, dan webinar eksklusif yang dikirim setiap hari Selasa pagi tanpa spam.",
    "Summary of creative industry trend research, business tips, and exclusive webinars sent every Tuesday morning without spam.",
  ],
  blog_press_badge: [
    "KONTRIBUSI PERS / PRESS RELEASE",
    "PRESS CONTRIBUTION / PRESS RELEASE",
  ],
  blog_press_title: [
    "Punya Berita atau Rilis Pers Mengenai Brand / Event Anda?",
    "Have News or Press Release About Your Brand / Event?",
  ],
  blog_press_desc: [
    "Publikasikan artikel, siaran pers, atau profil tokoh industri kreatif Anda di Indiekraf Media untuk menjangkau puluhan ribu pembaca aktif dan meningkatkan SEO kredibilitas merek Anda.",
    "Publish your article, press release, or creative industry profile on Indiekraf Media to reach tens of thousands of active readers and boost your brand's SEO credibility.",
  ],
  blog_press_btn: [
    "Kirim Rilis Pers Sekarang",
    "Submit Press Release Now",
  ],
  blog_searchPlaceholder: [
    "Cari topik, judul artikel, atau kata kunci...",
    "Search topics, article titles, or keywords...",
  ],
  blog_newsletter_placeholder: [
    "Masukkan alamat email aktif...",
    "Enter your active email address...",
  ],
  contact_hero_badge: [
    "HUBUNGI KAMI",
    "CONTACT US",
  ],
  contact_hero_title: [
    "Mari Hubungkan Ide Hebat Anda Dengan Ekosistem Kreatif Kami",
    "Let’s Connect Your Great Ideas With Our Creative Ecosystem",
  ],
  contact_hero_subtitle: [
    "Pintu kami selalu terbuka lebar. Apakah Anda ingin mengembangkan website premium, menerbitkan siaran pers bisnis, menyelenggarakan pelatihan SDM, atau sekadar berdiskusi santai di Malang Creative Center.",
    "Our doors are always wide open. Whether you want to develop a premium website, publish business press releases, organize HR training, or just have a warm coffee discussion at Malang Creative Center.",
  ],
  contact_rep_label: [
    "REPRESENTATIVE HUB",
    "REPRESENTATIVE HUB",
  ],
  contact_rep_title: [
    "Saluran Komunikasi Resmi",
    "Official Communication Channels",
  ],
  contact_rep_subtitle: [
    "Pilih metode komunikasi yang paling nyaman bagi Anda. Tim kami siap memberikan pelayanan terbaik.",
    "Choose the communication method most comfortable for you. Our team is ready to provide excellent service.",
  ],
  contact_office_label: [
    "KANTOR PUSAT",
    "HEADQUARTERS",
  ],
  contact_office_name: [
    "Telkom AI Center Malang",
    "Telkom AI Center Malang",
  ],
  contact_address: [
    "Jl. Jenderal Basuki Rahmat No.7-9, Kauman, Kec. Klojen, Kota Malang, Jawa Timur 65119",
    "Jl. Jenderal Basuki Rahmat No.7-9, Kauman, Kec. Klojen, Kota Malang, Jawa Timur 65119",
  ],
  contact_email_label: [
    "EMAIL UTAMA",
    "MAIN EMAIL",
  ],
  contact_hours_label: [
    "WAKTU OPERASIONAL",
    "OPERATIONAL HOURS",
  ],
  contact_hours_val: [
    "Senin - Jumat 08:30 WIB - 17:00 WIB",
    "Monday – Friday, 08:30–17:00 WIB (Western Indonesia Time)",
  ],
  contact_form_badge: [
    "KONSULTASI",
    "CONSULTATION",
  ],
  contact_form_title: [
    "Tulis Kebutuhan Proyek Kreatif Anda",
    "Write Your Creative Project Needs",
  ],
  contact_form_sub: [
    "Isi brief singkat di bawah ini, dan koordinator dari pilar layanan terkait akan merespons dalam kurang dari 4 jam kerja.",
    "Fill in the brief below, and a specialist coordinator from the relevant service pillar will respond in less than 4 working hours.",
  ],
  contact_form_label_name: [
    "NAMA LENGKAP ANDA",
    "YOUR FULL NAME",
  ],
  contact_form_label_email: [
    "ALAMAT EMAIL AKTIF",
    "ACTIVE EMAIL ADDRESS",
  ],
  contact_form_label_wa: [
    "NOMOR WHATSAPP",
    "WHATSAPP NUMBER",
  ],
  contact_form_label_service: [
    "LAYANAN YANG DIINGINKAN",
    "DESIRED SERVICE",
  ],
  contact_service_1: [
    "Indiekraf Media (Publishing & Ads)",
    "Indiekraf Media (Publishing & Ads)",
  ],
  contact_service_2: [
    "Indiekraf Studio (Website & Branding)",
    "Indiekraf Studio (Website & Branding)",
  ],
  contact_service_3: [
    "Indiekraf Academy (Training & SDM)",
    "Indiekraf Academy (Training & HR)",
  ],
  contact_service_4: [
    "Indiekraf Insight (Research & Data)",
    "Indiekraf Insight (Research & Data)",
  ],
  contact_form_label_detail: [
    "DETAIL RENCANA / PERTANYAAN PROYEK",
    "PROJECT DETAILS / INQUIRIES",
  ],
  contact_form_btn: [
    "Kirim Formulir Brief Kolaborasi",
    "Submit Collaboration Brief Form",
  ],
  contact_form_placeholder_name: [
    "Masukkan nama...",
    "Enter name...",
  ],
  contact_form_placeholder_email: [
    "nama@perusahaan.com",
    "name@company.com",
  ],
  contact_form_placeholder_wa: [
    "Contoh: 08123456789",
    "Example: 08123456789",
  ],
  about_page_badge: [
    "Indiekraf | Tentang Kami",
    "Indiekraf | About Us",
  ],
  pricing_page_badge: [
    "Indiekraf | Daftar Harga",
    "Indiekraf | Pricelist",
  ],
  blog_page_badge: [
    "Indiekraf | Blog",
    "Indiekraf | Blog",
  ],
  research_page_badge: [
    "Indiekraf | Riset",
    "Indiekraf | Research",
  ],
  research_page_title: [
    "Research Center",
    "Research Center",
  ],
  research_page_subtitle: [
    "E-book dan data industri kreatif dari Indiekraf, bisa langsung dibaca.",
    "E-books and creative industry data from Indiekraf, ready to read.",
  ],
};

/** Isi yang sama untuk kedua bahasa. */
export const VALUES: Record<string, string> = {
  footer_contact_email: "fikar@indiekraf.com",
  footer_contact_wa: "+62 823-3757-6338",
  footer_contact_web: "www.indiekraf.com",
  hero_cta_primary_link: "services",
  hero_cta_secondary_link: "about",
  cta_whatsapp_url: "https://api.whatsapp.com/send/?phone=6282337576338&text&type=phone_number&app_absent=0",
  social_facebook: "https://facebook.com/indiekraf",
  social_instagram: "https://instagram.com/indiekraf",
  social_twitter: "https://x.com/indiekraf",
  social_youtube: "https://youtube.com/@indiekraf",
  social_linkedin: "https://linkedin.com/company/indiekraf",
  footer_wa_url: "https://api.whatsapp.com/send/?phone=6282337576338&text&type=phone_number&app_absent=0",
  about_purpose_link_text: "indiekraf.com",
  about_hero_image: "/gambar.jpg",
  about_purpose_link_url: "https://indiekraf.com",
  contact_email: "hello@indiekraf.com",
  contact_maps_image: "/maps.png",
  contact_maps_embed: "https://www.google.com/maps/search/telkom+ai+center+malang/@-7.9581746,112.6069905,13.55z?entry=ttu&g_ep=EgoyMDI2MDcxMi4wIKXMDSoASAFQAw%3D%3D",
  email_destination_contact: "fikar@indiekraf.com",
  email_destination_newsletter: "fikar@indiekraf.com",
  email_destination_press_release: "fikar@indiekraf.com",
  about_approach_1_icon: "Lightbulb",
  about_approach_2_icon: "Sparkles",
  about_approach_3_icon: "Zap",
  about_approach_4_icon: "ShieldCheck",
};

/** Nama kunci lama yang masih mungkin tersimpan di database. */
const OLD_KEYS: Record<string, string[]> = {
  hero_badge: ['hero.badge'],
  hero_title: ['hero.title'],
  hero_subtitle: ['hero.subtitle'],
  about_tagline: ['about_badge'],
  pricing_hero_title: ['pricing.badge', 'pricing_title'],
  pricing_hero_subtitle: ['pricing.subtitle'],
  'why.title': ['why_hero_title'],
  'why.subtitle': ['why_hero_subtitle'],
  cta_badge: ['cta_work'],
  cta_whatsapp: ['cta_wa'],
  footer_desc: ['footer.desc'],
  contact_form_btn: ['contact_form_submit'],
  blog_press_badge: ['press_badge'],
  blog_press_title: ['press_title'],
  blog_press_desc: ['press_desc'],
  blog_press_btn: ['press_btn'],
};

/** Versi Inggrisnya memakai isi Indonesia kalau belum diisi. */
const SAME_IN_ENGLISH = ['contact_office_name', 'contact_address', 'cta_email'];

interface ServiceCard {
  title: string;
  title_en: string;
  description_id: string;
  description_en: string;
  list?: string[];
  list_en?: string[];
}

const card = (title: string, title_en: string, description_id: string, description_en: string, list?: string[]): ServiceCard => ({
  title,
  title_en,
  description_id,
  description_en,
  ...(list && { list, list_en: list }),
});

const SERVICES = [
  {
    id: 'media',
    title: 'Indiekraf Media',
    title_en: 'Indiekraf Media',
    tagline_id: 'PUBLISHING UNTUK KREDIBILITAS BRAND',
    tagline_en: 'PUBLISHING FOR BRAND CREDIBILITY',
    subtitle_id: 'LAYANAN INDIEKRAF',
    subtitle_en: 'INDIEKRAF SERVICES',
    description_id: 'Portal media ekonomi dan industri kreatif terkemuka di Indonesia dengan jangkauan pembaca yang luas dan tertarget. Bantu brand Anda tampil di media kredibel.',
    description_en: 'Leading creative economy & industry media portal in Indonesia with a wide and targeted readership. Help your brand gain high-level credibility and visibility.',
    icon: 'Newspaper',
    image_url: '/gambar.jpg',
    img_tag_id: 'PORTAL MEDIA & PUBLIKASI',
    img_tag_en: 'MEDIA PORTAL & PUBLICATION',
    cards: [
      card('Advertisement', 'Advertisement', 'Pemasangan banner strategis dan penempatan konten promosi di situs web utama Indiekraf untuk memaksimalkan eksposur brand Anda.', 'Strategic banner placement and promotional content positioning on the main Indiekraf website to maximize your brand exposure.'),
      card('Media Placement', 'Media Placement', 'Publikasi artikel review, profil bisnis, dan press release terintegrasi di platform media Indiekraf untuk meningkatkan kredibilitas.', 'Publication of review articles, business profiles, and press releases integrated on Indiekraf media platforms to boost credibility.'),
      card('Press Release', 'Press Release', 'Distribusi berita resmi perkembangan perusahaan, peluncuran produk baru, dan pengumuman strategis ke jaringan media publik.', 'Distribution of official company updates, new product launches, and strategic press releases to public media networks.'),
    ],
  },
  {
    id: 'studio',
    title: 'Indiekraf Studio',
    title_en: 'Indiekraf Studio',
    tagline_id: 'CREATIVE AGENCY BERBASIS PROJECT',
    tagline_en: 'PROJECT-BASED CREATIVE AGENCY',
    subtitle_id: 'LAYANAN INDIEKRAF',
    subtitle_en: 'INDIEKRAF SERVICES',
    description_id: 'Layanan kreatif lengkap berorientasi hasil untuk menyukseskan transformasi digital bisnis Anda, mulai dari pembentukan brand hingga pengembangan teknologi canggih.',
    description_en: 'Full creative result-oriented solutions designed to guide your business digital transformation journey, from brand strategy development to cutting-edge tech integration.',
    icon: 'Layers',
    image_url: '/gambar.jpg',
    img_tag_id: 'STUDIO KREATIF & DEVELOPMENT',
    img_tag_en: 'CREATIVE STUDIO & DEVELOPMENT',
    cards: [
      card('Digital Marketing', 'Digital Marketing', 'Strategi pemasaran digital menyeluruh untuk menjangkau target audiens dan meningkatkan penjualan produk secara efektif.', 'Comprehensive digital marketing strategies to reach target audience and effectively grow product sales.', ['Social Media Management', 'Content Creation & SEO', 'E-Commerce Handling']),
      card('Branding & Graphic Design', 'Branding & Graphic Design', 'Perancangan identitas visual dan elemen brand profesional untuk membangun citra bisnis yang kuat dan berkarakter.', 'Professional visual identity and brand element design to build a strong, distinct brand image.', ['Brand Identity', 'Key Visual Design', 'Packaging & Label']),
      card('UI/UX Design', 'UI/UX Design', 'Desain antarmuka dan pengalaman pengguna yang intuitif, estetis, serta ramah pengguna untuk aplikasi dan web.', 'Intuitive, aesthetic, and user-friendly interface and experience design for web and mobile applications.', ['Website & Mobile App Design', 'Dashboard Design', 'UX Audit & Testing']),
      card('Web Development', 'Web Development', 'Pengembangan website cepat, responsif, dan aman sesuai kebutuhan bisnis dari company profile hingga web app khusus.', 'Fast, responsive, and secure web development tailored to your business from company profiles to custom web apps.', ['Company Profile', 'E-Commerce Website', 'Custom Web Application']),
      card('Apps Development', 'Apps Development', 'Pengembangan aplikasi mobile iOS dan Android yang stabil, performa tinggi, dan siap rilis di app store.', 'Stable, high-performance iOS and Android mobile app development ready for store deployment.', ['Android Native', 'iOS Native', 'Hybrid Mobile Apps']),
    ],
  },
  {
    id: 'academy',
    title: 'Indiekraf Academy',
    title_en: 'Indiekraf Academy',
    tagline_id: 'AKADEMI KREATIF UNTUK SDM UNGGUL',
    tagline_en: 'CREATIVE ACADEMY FOR EXCELLENT TALENT',
    subtitle_id: 'LAYANAN INDIEKRAF',
    subtitle_en: 'INDIEKRAF SERVICES',
    description_id: 'Laboratorium akademik nonformal untuk mencetak talenta unggul industri kreatif Indonesia melalui kurikulum adaptif berbasis kebutuhan industri nyata.',
    description_en: 'Nonformal academic laboratory designed to foster outstanding creative industry talents in Indonesia through industry-aligned, adaptive curriculums.',
    icon: 'GraduationCap',
    image_url: '/gambar.jpg',
    img_tag_id: 'EDUKASI & WORKSHOP',
    img_tag_en: 'EDUCATION & WORKSHOP',
    cards: [
      card('Program Activation', 'Program Activation', 'Penyelenggaraan event kreatif, workshop, kompetisi, festival, & pameran berskala regional dan nasional.', 'Organization of creative events, workshops, competitions, festivals, & regional/national exhibitions.'),
      card('In House Training', 'In House Training', 'Program pelatihan dan pembinaan kompetensi internal perusahaan yang disesuaikan dengan kebutuhan transformasi bisnis.', 'Customized corporate training and internal competency development programs aligned to business transformation.'),
      card('Praktisi Mengajar', 'Practitioner Teaching', 'Sesi kuliah tamu, mentorship, dan kelas berbagi bersama praktisi ahli industri kreatif secara langsung ke institusi.', 'Guest lectures, mentoring sessions, and expert practitioner masterclasses directly for educational institutions.'),
      card('Creative Tour', 'Creative Tour', 'Kunjungan edukatif terarah langsung ke sentra industri, studio agensi kreatif, dan digital hub penunjang riset.', 'Educational tours directly to major creative hubs, agency studios, and digital research centers.'),
      card('Internship Program', 'Internship Program', 'Program magang industri intensif bersertifikat untuk siswa, mahasiswa, dan guru pembimbing vokasi.', 'Structured certified apprenticeship programs for students, academics, and vocational educators.'),
      card('Sertifikasi BNSP', 'BNSP Certification', 'Pembekalan materi kompetensi profesi dan fasilitasi uji kompetensi bersertifikat BNSP.', 'Professional competency preparation and official coordination for national BNSP certification.'),
    ],
  },
  {
    id: 'insight',
    title: 'Indiekraf Insight Center',
    title_en: 'Indiekraf Insight Center',
    tagline_id: 'RISET INDUSTRI KREATIF BERBASIS DATA',
    tagline_en: 'DATA-DRIVEN CREATIVE INDUSTRY RESEARCH',
    subtitle_id: 'LAYANAN INDIEKRAF',
    subtitle_en: 'INDIEKRAF SERVICES',
    description_id: 'Pusat riset dan olah data terpadu yang menghasilkan pemetaan strategi bisnis, studi kelayakan, analisis tren, dan rekomendasi kebijakan publik berbasis bukti.',
    description_en: 'A strategic market intelligence center providing primary creative sector insights, enabling accurate digital transformation strategies and policy formations.',
    icon: 'BarChart2',
    image_url: '/gambar.jpg',
    img_tag_id: 'RISET INDUSTRI KREATIF BERBASIS DATA',
    img_tag_en: 'DATA-DRIVEN CREATIVE INDUSTRY RESEARCH',
    cards: [
      card('Riset Produk & Digital', 'Product & Digital Research', 'Analisis segmentasi pasar mendalam, pemetaan riset pengguna sasaran, uji kelayakan bisnis, & blueprint produk digital.', 'Market segmentation research, user behavior analysis, business feasibility studies, & digital product blueprinting.'),
      card('Kebijakan Publik', 'Public Policy', 'Penyusunan naskah akademik kebijakan, pemetaan kajian dampak industri, dan perumusan riset berbasis data untuk pemerintah.', 'Academic policy writing, mapping industry impact assessments, and formulating research for government and institutions.'),
      card('Pengembangan Komunitas', 'Community Development', 'Pemetaan jejaring struktural, pengorganisasian kolaborasi komunitas lokal, & perumusan framework pertumbuhan sektor.', 'Structural network studies, organizing local community collaborations, & formulating frameworks for ecosystem growth.'),
      card('Kota Kreatif', 'Creative City', 'Konsultasi roadmap kota kreatif daerah, analisis indeks pengembangan lokal, serta pendampingan proses sertifikasi wilayah.', 'Roadmap development for local creative cities, analyzing local development potential, and regional certification assistance.'),
    ],
  },
];

const plan = (
  n: number,
  name: string,
  price: [string, string],
  unit: [string, string],
  subtitle: [string, string],
  badge: string,
  button: [string, string],
  bullets: string[],
  bullets_en: string[],
) => ({
  id: `plan-${n}`,
  name, name_en: name,
  subtitle: subtitle[0], subtitle_en: subtitle[1],
  price: price[0], price_en: price[1],
  unit: unit[0], unit_en: unit[1],
  badge, badge_en: badge,
  is_best_value: badge === 'BEST VALUE',
  bullets, bullets_en,
  btn_text_id: button[0], btn_text_en: button[1],
  link: 'contact',
});

/** Daftar bawaan, dipakai selama daftarnya belum pernah disimpan dari CMS. */
export const LISTS: Record<string, any[]> = {
  navbar_menu_items: [
    { id: 'home', labelId: 'Beranda', labelEn: 'Home', active: true, order: 1 },
    { id: 'about', labelId: 'Tentang Kami', labelEn: 'About Us', active: true, order: 2 },
    { id: 'services', labelId: 'Layanan', labelEn: 'Services', active: true, order: 3 },
    { id: 'pricing', labelId: 'Daftar Harga', labelEn: 'Pricelist', active: true, order: 4 },
    { id: 'portfolio', labelId: 'Portofolio', labelEn: 'Portfolio', active: true, order: 5 },
    { id: 'blog', labelId: 'Blog', labelEn: 'Blog', active: true, order: 6 },
    { id: 'research', labelId: 'Riset', labelEn: 'Research', active: true, order: 7 },
    { id: 'contact', labelId: 'Hubungi Kami', labelEn: 'Contact Us', active: true, order: 8 },
  ],
  navbar_languages: [
    { code: 'id', label: '🇮🇩 IND', active: true, order: 1 },
    { code: 'en', label: '🇺🇸 ENG', active: true, order: 2 },
  ],
  hero_pillars_list: [
    { id: 'media', title_id: 'Indiekraf Media', title_en: 'Indiekraf Media', category_id: 'Portal Berita & Media', category_en: 'Creative Hub & News', image: '/gambar.jpg', link: '#media' },
    { id: 'studio', title_id: 'Indiekraf Studio', title_en: 'Indiekraf Studio', category_id: 'Desain & Teknologi', category_en: 'Design & Tech Suite', image: '/gambar.jpg', link: '#services' },
    { id: 'academy', title_id: 'Indiekraf Academy', title_en: 'Indiekraf Academy', category_id: 'Akselerasi SDM', category_en: 'Talent Acceleration', image: '/gambar.jpg', link: '#academy' },
    { id: 'insight', title_id: 'Indiekraf Insight', title_en: 'Indiekraf Insight', category_id: 'Riset Data & Pasar', category_en: 'Data & Market Research', image: '/gambar.jpg', link: '#insight' },
  ],
  about_photos_list: ['/gambar.jpg'],
  about_hero_photos: ['/gambar.jpg'],
  stats_list_data: [
    { id: 'visitor', value: '75.000+', labelId: 'Pengunjung Bulanan', labelEn: 'Monthly Visitors', iconName: 'Users' },
    { id: 'follower', value: '10.000+', labelId: 'Pengikut Media Sosial', labelEn: 'Social Media Followers', iconName: 'TrendingUp' },
    { id: 'channel', value: '10+', labelId: 'Saluran Media Sosial', labelEn: 'Social Media Channels', iconName: 'Globe' },
    { id: 'reach', value: '100.000+', labelId: 'Jangkauan & Kunjungan Bulanan', labelEn: 'Monthly Reach & Visits', iconName: 'Eye' },
  ],
  services_pillars_list: SERVICES,
  home_pricing_plans: [
    plan(1, 'Indiekraf Media Placement', ['Rp 2,5 Juta', 'IDR 2.5 Million'], ['/ project', '/ project'], ['Untuk Bisnis Rintisan & Brand', 'For Startups & Brands'], 'STARTER', ['Pilih Paket', 'Choose Package'],
      ['Liputan Media & Press Release', 'Publikasi Sosial Media Indiekraf', 'Penulisan Artikel Promosi', 'Laporan Performa Publikasi'],
      ['Media Coverage & Press Release', 'Indiekraf Social Media Publication', 'Promotional Article Writing', 'Publication Performance Report']),
    plan(2, 'Indiekraf Creative Studio', ['Rp 7,5 Juta', 'IDR 7.5 Million'], ['/ bulan', '/ month'], ['Solusi Agensi Kreatif Terpadu', 'Integrated Creative Agency Solution'], 'BEST VALUE', ['Pilih Paket Popular', 'Choose Popular Package'],
      ['Desain Identitas Brand & UI/UX', 'Pengembangan Website & App', 'Konten Digital & Copywriting', 'Dedicated Creative Specialist'],
      ['Brand Identity & UI/UX Design', 'Website & App Development', 'Digital Content & Copywriting', 'Dedicated Creative Specialist']),
    plan(3, 'Indiekraf Academy', ['Rp 5,0 Juta', 'IDR 5.0 Million'], ['/ batch', '/ batch'], ['In-House Training & Class', 'In-House Training & Class'], 'PRO', ['Pilih Paket', 'Choose Package'],
      ['Workshop Terstruktur 3-5 Hari', 'Pemateri Praktisi Profesional', 'Sertifikat Workshop & Modul', 'Pendampingan & Evaluasi'],
      ['Structured 3-5 Days Workshop', 'Professional Practitioner Speakers', 'Workshop Certificate & Module', 'Mentorship & Evaluation']),
    plan(4, 'Indiekraf Insight Center', ['Rp 12,5 Juta', 'IDR 12.5 Million'], ['/ riset', '/ research'], ['Data & Market Intelligence', 'Data & Market Intelligence'], 'ENTERPRISE', ['Hubungi Kami', 'Contact Us'],
      ['Riset Pasar & Ekonomi Kreatif', 'Analisis Data Primar & Sekunder', 'Laporan Komprehensif & Strategy', 'Konsultasi Eksklusif Analis'],
      ['Market & Creative Economy Research', 'Primary & Secondary Data Analysis', 'Comprehensive Report & Strategy', 'Exclusive Analyst Consultation']),
  ],
  about_leadership_list: [
    { name: 'M Ziaelfkar Albaba', initials: 'MZ', role_id: 'DIRECTOR', role_en: 'DIRECTOR', subtitle_id: 'CO-FOUNDER', subtitle_en: 'CO-FOUNDER', desc_id: 'Memimpin visi strategis, hubungan kelembagaan, dan pengembangan bisnis Indiekraf Indonesia.', desc_en: 'Leads the strategic vision, institutional relations, and business development of Indiekraf Indonesia.', email: 'albab@indiekraf.com', image: '' },
    { name: 'Fariz Rizky Wijaya', initials: 'FR', role_id: 'CREATIVE', role_en: 'CREATIVE', subtitle_id: 'CO-FOUNDER', subtitle_en: 'CO-FOUNDER', desc_id: 'Mengelola arah kreatif, strategi brand, dan inovasi layanan digital pada setiap project Indiekraf.', desc_en: 'Manages creative direction, branding strategy, and digital service innovation for every Indiekraf project.', email: 'fariz@indiekraf.com', image: '' },
  ],
  about_legal_list: [
    { label_id: 'Legal', label_en: 'Legal Status', value_id: 'Perseroan Terbatas (PT)', value_en: 'Perseroan Terbatas (PT)' },
    { label_id: 'Nama Legal', label_en: 'Legal Name', value_id: 'PT. INDIEKRAF INDONESIA DIGITAL KREATIF', value_en: 'PT. INDIEKRAF INDONESIA DIGITAL KREATIF' },
    { label_id: 'Nomor Akta', label_en: 'Deed Number', value_id: 'Nomor 6 tanggal 14 Juli 2020', value_en: 'No. 6 dated July 14, 2020' },
    { label_id: 'Notaris', label_en: 'Notary', value_id: 'Mochamad Syafrizal Bashori, SH., MKN.', value_en: 'Mochamad Syafrizal Bashori, SH., MKN.' },
    { label_id: 'No. SK Kemenkumham', label_en: 'Ministry Decree No.', value_id: 'AHU-0036931.AH.01.01. TAHUN 2020', value_en: 'AHU-0036931.AH.01.01. TAHUN 2020' },
    { label_id: 'Nomor NPWP', label_en: 'Tax ID (NPWP)', value_id: '95.518.163.1-623.000', value_en: '95.518.163.1-623.000' },
    { label_id: 'Nomor Induk Berusaha (NIB)', label_en: 'Business ID (NIB)', value_id: '0220303861845', value_en: '0220303861845' },
  ],
  about_clients_list: [
    { title_id: 'UMKM & Startup', title_en: 'MSMEs & Startups', desc_id: 'Brand lokal yang ingin tumbuh dan bersaing di era digital', desc_en: 'Local brands looking to grow and compete in the digital era', iconName: 'Briefcase' },
    { title_id: 'Perusahaan & Korporasi (B2B)', title_en: 'Corporates & Enterprises', desc_id: 'Perusahaan yang butuh transformasi digital terstruktur', desc_en: 'Companies requiring structured digital transformation', iconName: 'Building' },
    { title_id: 'Pemerintahan & Non-Profit', title_en: 'Government & Non-Profit', desc_id: 'Dinas dan lembaga yang membutuhkan komunikasi publik yang efektif', desc_en: 'Agencies requiring highly effective public communications', iconName: 'Network' },
    { title_id: 'Institusi Pendidikan', title_en: 'Educational Institutions', desc_id: 'Universitas dan sekolah yang ingin memperkuat brand akademik', desc_en: 'Universities and schools aiming to strengthen academic branding', iconName: 'GraduationCap' },
    { title_id: 'Komunitas Kreatif', title_en: 'Creative Communities', desc_id: 'Organisasi nirlaba dan komunitas kreatif yang ingin berdampak lebih luas', desc_en: 'Non-profits and creative hubs aiming for a broader social impact', iconName: 'Heart' },
  ],
  footer_layanan_links: [
    { id: '1', label_id: 'Indiekraf Media', label_en: 'Indiekraf Media', url: 'media' },
    { id: '2', label_id: 'Indiekraf Studio', label_en: 'Indiekraf Studio', url: 'studio' },
    { id: '3', label_id: 'Indiekraf Academy', label_en: 'Indiekraf Academy', url: 'academy' },
    { id: '4', label_id: 'Insight Center', label_en: 'Insight Center', url: 'insight' },
  ],
  footer_quick_links: [
    { id: '1', label_id: 'Tentang Kami', label_en: 'About Us', url: 'about' },
    { id: '2', label_id: 'Daftar Harga', label_en: 'Pricelist', url: 'pricing' },
    { id: '3', label_id: 'Portofolio', label_en: 'Portfolio', url: 'portfolio' },
    { id: '4', label_id: 'Hubungi Kami', label_en: 'Contact Us', url: 'contact' },
  ],
};

const text = (...values: unknown[]): string | undefined =>
  values.find((v): v is string => typeof v === 'string' && v.trim() !== '');

const parseList = (json: unknown): any[] => {
  if (Array.isArray(json)) return json;
  try {
    const list = JSON.parse(String(json));
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
};

const byOrder = (a: any, b: any) => (a.order || 0) - (b.order || 0);

const [MEDIA, STUDIO, ACADEMY, INSIGHT] = SERVICES.map(s => s.cards);

/**
 * Penjelasan bawaan untuk kartu layanan yang belum punya penjelasan.
 * Dicocokkan dari kata di judulnya, bukan dari urutannya, supaya tidak tertukar.
 */
const CARD_HINTS: [RegExp, ServiceCard][] = [
  [/adver|iklan/, MEDIA[0]],
  [/placement|penempatan/, MEDIA[1]],
  [/press|pers\b|rilis/, MEDIA[2]],
  [/digital marketing|pemasaran digital/, STUDIO[0]],
  [/branding|graphic|grafis/, STUDIO[1]],
  [/\bui\b|\bux\b/, STUDIO[2]],
  [/web/, STUDIO[3]],
  [/\bapps?\b|aplikasi/, STUDIO[4]],
  [/activation|aktivasi/, ACADEMY[0]],
  [/in[ -]house|internal/, ACADEMY[1]],
  [/praktisi|practitioner|mengajar|teaching/, ACADEMY[2]],
  [/\btou?r\b|\btur\b/, ACADEMY[3]],
  [/internship|magang/, ACADEMY[4]],
  [/bnsp|sertifikasi|certification/, ACADEMY[5]],
  [/bootcamp|mentorship|bimbingan/, card('Mentorship & Bootcamp', 'Mentorship & Bootcamp', 'Pendampingan intensif dan kelas akselerasi keterampilan bersama praktisi berpengalaman untuk mencetak SDM siap kerja.', 'Intensive mentoring and skill acceleration bootcamps with experienced practitioners for workforce readiness.')],
  [/riset produk|product/, INSIGHT[0]],
  [/kebijakan|policy/, INSIGHT[1]],
  [/komunitas|community/, INSIGHT[2]],
  [/kota|city/, INSIGHT[3]],
];

/** Layanan mana yang dimaksud, dilihat dari id atau judulnya. */
const serviceKind = (p: any): string | undefined => {
  if (SERVICES.some(s => s.id === p.id)) return p.id;
  const title = String(p.title_id || p.title || '').toLowerCase();
  if (title.includes('media')) return 'media';
  if (title.includes('studio')) return 'studio';
  if (title.includes('academy') || title.includes('akademi')) return 'academy';
  if (title.includes('insight') || title.includes('riset')) return 'insight';
  return undefined;
};

/** Lengkapi kolom layanan yang masih kosong dengan teks bawaannya. */
function fillServices(saved: any[]): any[] {
  const used = new Set<string>();
  return saved.map((p, i) => {
    const kind = serviceKind(p);
    const base: any = SERVICES.find(s => s.id === kind) ?? { cards: [] };
    const id = kind && !used.has(kind) ? kind : String(p.id || `layanan-${i + 1}`);
    used.add(id);
    const { title_id, description, tagline, subtitle, ...rest } = p;
    const savedCards: any[] = Array.isArray(p.cards) && p.cards.length > 0 ? p.cards : base.cards;
    return {
      ...rest,
      id,
      title: text(title_id, p.title, base.title) ?? '',
      title_en: text(p.title_en, base.title_en, p.title) ?? '',
      tagline_id: text(p.tagline_id, tagline, base.tagline_id) ?? '',
      tagline_en: text(p.tagline_en, base.tagline_en) ?? '',
      subtitle_id: text(p.subtitle_id, subtitle, base.subtitle_id) ?? '',
      subtitle_en: text(p.subtitle_en, base.subtitle_en) ?? '',
      description_id: text(p.description_id, description, base.description_id) ?? '',
      description_en: text(p.description_en, base.description_en) ?? '',
      icon: text(p.icon) ?? 'Layers',
      image_url: text(p.image_url) ?? '/gambar.jpg',
      img_tag_id: text(p.img_tag_id, p.tagline_id, base.img_tag_id) ?? '',
      img_tag_en: text(p.img_tag_en, base.img_tag_en) ?? '',
      cards: savedCards.map((c) => {
        const title = text(c.title_id, c.title) ?? '';
        const title_en = text(c.title_en, title) ?? '';
        const words = `${title} ${title_en}`.toLowerCase();
        const like: Partial<ServiceCard> = CARD_HINTS.find(([hint]) => hint.test(words))?.[1] ?? {};
        const { title_id: _oldTitle, description: _oldText, ...cardRest } = c;
        return {
          ...cardRest,
          title,
          title_en,
          description_id: text(c.description_id, c.description, like.description_id) ?? '',
          description_en: text(c.description_en, c.description, like.description_en) ?? '',
          list: c.list ?? like.list ?? [],
          list_en: c.list_en ?? c.list ?? like.list_en ?? [],
        };
      }),
    };
  });
}

/** Halaman yang belum ada di menu tersimpan tetap muncul di CMS, dalam keadaan tidak tampil. */
const fillMenu = (saved: any[]): any[] => {
  const menu = [...saved].sort(byOrder);
  const missing = LISTS.navbar_menu_items.filter(d => !menu.some(m => m.id === d.id)).map(d => ({ ...d, active: false }));
  return [...menu, ...missing].map((item, i) => ({ ...item, order: i + 1 }));
};

const fillHomeCards = (saved: any[]): any[] =>
  [...saved].sort(byOrder).map(({ title, category, ...p }) => ({
    ...p,
    title_id: text(p.title_id, title) ?? '',
    title_en: text(p.title_en, title) ?? '',
    category_id: text(p.category_id, category, p.tagline_id) ?? '',
    category_en: text(p.category_en, category, p.tagline_en, p.tagline_id) ?? '',
  }));

/** Isi lengkap website: yang tersimpan di CMS, sisanya teks bawaan. */
export function fillContent(raw: Record<string, any> | null | undefined): Settings {
  const data = raw ?? {};
  const out: Record<string, any> = { ...data };

  for (const [key, [id, en]] of Object.entries(TEXTS)) {
    const keys = [key, ...(key.includes('.') ? [key.replace(/\./g, '_')] : []), ...(OLD_KEYS[key] ?? [])];
    const indonesian = text(...keys.map(k => data[`${k}_id`]), ...keys.map(k => data[k]));
    out[`${key}_id`] = indonesian ?? id;
    out[`${key}_en`] = text(...keys.map(k => data[`${k}_en`]), SAME_IN_ENGLISH.includes(key) ? indonesian : undefined) ?? en;
  }

  for (const [key, value] of Object.entries(VALUES)) out[key] = text(data[key]) ?? value;

  for (const [key, fallback] of Object.entries(LISTS)) {
    let list = parseList(data[key]);
    if (key === 'about_photos_list' && list.length === 0 && text(data.about_image)) list = [data.about_image];
    // Sebelum diatur sendiri, hero Tentang Kami memakai foto utama dan foto bagian Tentang di Beranda.
    if (key === 'about_hero_photos' && list.length === 0) {
      list = [...new Set([text(data.about_hero_image), ...readList(out, 'about_photos_list')].filter(Boolean))];
    }
    if (list.length === 0) list = fallback;
    if (key === 'navbar_menu_items') list = fillMenu(list);
    // Kode bahasa lama "eng" disamakan menjadi "en".
    if (key === 'navbar_languages') list = list.map(l => ({ ...l, code: String(l.code).startsWith('en') ? 'en' : 'id' }));
    if (key === 'services_pillars_list') list = fillServices(list);
    if (key === 'hero_pillars_list') list = fillHomeCards(list);
    out[key] = JSON.stringify(list);
  }
  return out;
}

/** Baca satu daftar dari hasil fillContent(). */
export const readList = (settings: Settings, key: string): any[] => parseList(settings[key]);

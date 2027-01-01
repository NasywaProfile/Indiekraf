import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, 
  Compass, 
  Check, 
  FileText, 
  Lightbulb, 
  Users, 
  Zap, 
  Building, 
  Network, 
  GraduationCap, 
  Heart, 
  Mail, 
  ArrowUpRight, 
  Briefcase,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Cpu,
  Award,
  Presentation,
  MapPin,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Globe,
  Target,
  Rocket,
  Flag,
  Star
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { readList } from '../content';
import { siteIcon } from '../icons';
import { webUrl } from '../routes';
import PageHeader from './PageHeader';

interface AboutPageProps {
  onBackToHome: () => void;
  onScrollToContact: () => void;
}

export default function AboutPage({ onBackToHome, onScrollToContact }: AboutPageProps) {
  const { language, settings } = useLanguage();

  const dynamicClientsList = readList(settings, 'about_clients_list');

  const t = {
    id: {
      aboutUs: "TENTANG KAMI",
      heroTitle: settings['about_page_title_id'] || settings['about_page_title'] || "Berangkat dari pemahaman,",
      heroTitleHighlight: (settings['about_page_title_id'] || settings['about_page_title']) ? "" : "bukan sekadar eksekusi.",
      heroDesc: settings['about_page_desc_id'] || settings['about_page_desc'] || "Indiekraf adalah creative & digital agency yang hadir sejak 2018 di Malang — membantu bisnis, institusi, dan brand Indonesia tumbuh secara berkelanjutan di era digital.",
      stats: {
        est: settings['about_stat_est_id'] || settings['about_stat_est'] || "Est. 2018",
        location: settings['about_stat_loc_id'] || settings['about_stat_loc'] || "Malang, Jawa Timur",
        projects: settings['about_stat_projects_id'] || settings['about_stat_projects'] || "100+ Proyek",
        clients: settings['about_stat_clients_id'] || settings['about_stat_clients'] || "100+ Klien"
      },
      leadership: {
        tag: "BOARD OF DIRECTORS",
        title: "Tim Kepemimpinan",
        subtitle: "Para profesional kreatif di balik arah strategis Indiekraf Indonesia."
      },
      purpose: {
        tag: settings['about_purpose_tag_id'] || "ARAH & TUJUAN",
        title: settings['about_purpose_title_id'] || "Arah yang Kami Tuju",
        subtitle: settings['about_purpose_subtitle_id'] || "Panduan strategis dalam menggerakkan ekosistem industri kreatif nasional.",
        visi: {
          tag: settings['about_vision_tag_id'] || "VISI KAMI",
          title: settings['about_vision_title_id'] || "Apa yang Kami Impikan",
          desc: settings['about_vision_id'] || settings['about_vision'] || "Menjadi landasan utama sebagai sumber informasi independen terkemuka yang menyajikan berbagai info relevan mengenai Ekonomi Kreatif dan sektor pariwisata secara akurat & berdampak."
        },
        misi: {
          tag: settings['about_mission_tag_id'] || "MISI KAMI",
          title: settings['about_mission_title_id'] || "Bagaimana Kami Melangkah",
          bullets: settings['about_mission_id']
            ? settings['about_mission_id'].split('\n').filter(Boolean)
            : [
                "Menghadirkan konten berbasis best practice industri kreatif.",
                "Inovasi platform digital pendukung produktivitas bisnis.",
                "Membangun kemitraan erat bersama komunitas & instansi strategis."
              ]
        }
      },
      legal: {
        tag: "LEGALITAS PERUSAHAAN",
        title: "Beroperasi Secara Resmi & Transparan.",
        desc: "Indiekraf beroperasi sebagai badan usaha resmi yang terdaftar dan di bawah legalitas penuh, sehingga setiap kemitraan berjalan dengan landasan hukum yang kuat dan kepercayaan yang terjaga.",
        alert: "Semua dokumen legalitas tersedia dan dapat diverifikasi secara transparan untuk kerja sama resmi.",
        items: [
          { label: "Badan Hukum", value: "PT (Perseroan Terbatas)" },
          { label: "Nama Legal", value: "PT Indiekraf Indonesia Digital Kreatif" },
          { label: "Nomor Akta", value: "Tersedia untuk kerja sama resmi" },
          { label: "SK Kemenkumham", value: "Terdaftar resmi" },
          { label: "NPWP", value: "Wajib Pajak Terdaftar" },
          { label: "NIB", value: "Nomor Induk Berusaha (NIB)" }
        ]
      },
      howWeWork: {
        tag: "METODE & CARA KERJA",
        title: "Pendekatan Kami",
        subtitle: "Setiap proyek dimulai dari pemahaman mendalam, bukan asumsi. Begini cara kami bekerja.",
        steps: [
          {
            num: "01",
            title: "Business-driven",
            desc: "Setiap keputusan desain dan teknologi selalu dikaitkan dengan tujuan bisnis klien."
          },
          {
            num: "02",
            title: "User-centered",
            desc: "Pengalaman pengguna menjadi inti dari setiap produk yang kami kembangkan."
          },
          {
            num: "03",
            title: "Agile & Adaptive",
            desc: "Fleksibel terhadap perubahan kebutuhan dan cepat beradaptasi dengan dinamika pasar."
          },
          {
            num: "04",
            title: "Quality-oriented",
            desc: "Menjaga standar kualitas tinggi dari sisi desain, performa, dan keberlanjutan sistem."
          }
        ]
      },
      clientsServed: {
        tag: settings['about_client_tag_id'] || "SASARAN & MITRA",
        title: settings['about_client_title_id'] || "Siapa yang Kami Layani?",
        subtitle: settings['about_client_subtitle_id'] || "Indiekraf hadir untuk berbagai skala bisnis dan jenis institusi — dari startup lokal hingga korporasi nasional.",
        items: dynamicClientsList.map(c => ({
          title: c.title_id || '',
          desc: c.desc_id || '',
          iconName: c.iconName || 'Briefcase'
        }))
      },
      highlights: [
        "Meningkatkan kredibilitas brand",
        "Mengoptimalkan proses bisnis",
        "Memperluas jangkauan pasar",
        "Menghadirkan pengalaman digital"
      ]
    },
    en: {
      aboutUs: "ABOUT US",
      heroTitle: settings['about_page_title_en'] || "Built on deep understanding,",
      heroTitleHighlight: settings['about_page_title_en'] ? "" : "not just execution.",
      heroDesc: settings['about_page_desc_en'] || "Indiekraf is a creative & digital agency based in Malang since 2018 — helping Indonesian businesses, institutions, and brands grow sustainably in the digital era.",
      stats: {
        est: settings['about_stat_est_en'] || "Est. 2018",
        location: settings['about_stat_loc_en'] || "Malang, East Java",
        projects: settings['about_stat_projects_en'] || "100+ Projects",
        clients: settings['about_stat_clients_en'] || "100+ Clients"
      },
      leadership: {
        tag: "BOARD OF DIRECTORS",
        title: "Board of Directors",
        subtitle: "The creative minds steering Indiekraf Indonesia's strategic direction."
      },
      purpose: {
        tag: settings['about_purpose_tag_en'] || "PURPOSE & VALUES",
        title: settings['about_purpose_title_en'] || "Where We Are Headed",
        subtitle: settings['about_purpose_subtitle_en'] || "Strategic guidance in driving the creative industry ecosystem.",
        visi: {
          tag: settings['about_vision_tag_en'] || "OUR VISION",
          title: settings['about_vision_title_en'] || "What We Envision",
          desc: settings['about_vision_en'] || "To become the premier cornerstone and independent information hub delivering accurate, impactful insights on the Creative Economy and tourism sector."
        },
        misi: {
          tag: settings['about_mission_tag_en'] || "OUR MISSION",
          title: settings['about_mission_title_en'] || "How We Step Forward",
          bullets: settings['about_mission_en']
            ? settings['about_mission_en'].split('\n').filter(Boolean)
            : [
                "Delivering content based on creative industry best practices.",
                "Innovative digital platforms supporting business productivity.",
                "Building robust partnerships with communities & strategic institutions."
              ]
        }
      },
      legal: {
        tag: "COMPANY LEGALITY",
        title: "Operating Officially & Transparently.",
        desc: "Indiekraf operates as a fully registered and legal business entity, ensuring every partnership is built on solid legal ground and preserved trust.",
        alert: "All legal documents are available and fully verifiable for official collaborations.",
        items: [
          { label: "Legal Status", value: "PT (Perseroan Terbatas / LLC)" },
          { label: "Legal Name", value: "PT Indiekraf Indonesia Digital Kreatif" },
          { label: "Deed Number", value: "Available for official collaboration" },
          { label: "Ministry Decree", value: "Officially registered" },
          { label: "Tax ID (NPWP)", value: "Registered taxpayer" },
          { label: "Business ID (NIB)", value: "Business Identification Number (NIB)" }
        ]
      },
      howWeWork: {
        tag: "OUR WORKFLOW",
        title: "Our Approach",
        subtitle: "Every project starts with a deep understanding, never assumptions. Here is how we work.",
        steps: [
          {
            num: "01",
            title: "Business-driven",
            desc: "Every design and technology decision is aligned directly with our client's business goals."
          },
          {
            num: "02",
            title: "User-centered",
            desc: "User experience remains at the core of every digital product we develop."
          },
          {
            num: "03",
            title: "Agile & Adaptive",
            desc: "Flexible to evolving needs and quick to pivot in dynamic market environments."
          },
          {
            num: "04",
            title: "Quality-oriented",
            desc: "Upholding high-quality standards in design, performance, and system sustainability."
          }
        ]
      },
      clientsServed: {
        tag: settings['about_client_tag_en'] ?? "PARTNERS & CLIENTS",
        title: settings['about_client_title_en'] ?? "Who We Serve",
        subtitle: settings['about_client_subtitle_en'] ?? "Indiekraf serves various business scales and institutions — from local startups to national corporations.",
        items: dynamicClientsList.map(c => ({
          title: c.title_en || c.title_id || '',
          desc: c.desc_en || c.desc_id || '',
          iconName: c.iconName || 'Briefcase'
        }))
      },
      highlights: [
        "Boost brand credibility",
        "Optimize business processes",
        "Expand market reach",
        "Deliver premium digital experiences"
      ]
    }
  };

  const currentT = language === 'id' ? t.id : t.en;

  const leadershipList = readList(settings, 'about_leadership_list');

  const isEn = (language || '').toLowerCase().startsWith('en');

  const leadershipTagText = isEn
    ? (settings?.['about_leadership_tag_en'] || 'BOARD OF DIRECTORS')
    : (settings?.['about_leadership_tag_id'] || settings?.['about_leadership_tag'] || currentT.leadership.tag);

  const leadershipTitleText = isEn
    ? (settings?.['about_leadership_title_en'] || 'Leadership Team')
    : (settings?.['about_leadership_title_id'] || settings?.['about_leadership_title'] || currentT.leadership.title);

  const leadershipSubtitleText = isEn
    ? (settings?.['about_leadership_desc_en'] || 'The creative minds driving the strategic vision of Indiekraf Indonesia.')
    : (settings?.['about_leadership_desc_id'] || settings?.['about_leadership_desc'] || currentT.leadership.subtitle);

  const legalTagText = settings?.[`about_legal_tag_${language}`] ?? currentT.legal.tag;
  const legalTitleText = settings?.[`about_legal_title_${language}`] ?? currentT.legal.title;
  const legalDescText = settings?.[`about_legal_desc_${language}`] ?? currentT.legal.desc;
  const legalAlertText = settings?.[`about_legal_alert_${language}`] ?? currentT.legal.alert;

  const legalLedgerName = settings?.[`about_legal_ledger_name_${language}`] ?? "PT INDIEKRAF INDONESIA DIGITAL KREATIF";
  const legalLedgerFooterLeft = settings?.[`about_legal_ledger_footer_left_${language}`] ?? "ISSUED BY REPUBLIC OF INDONESIA";
  const legalLedgerFooterRight = settings?.[`about_legal_ledger_footer_right_${language}`] ?? "";

  const legalTagIcon = settings?.['about_legal_tag_icon'] ?? 'shield-check';
  const legalAlertIcon = settings?.['about_legal_alert_icon'] ?? 'check-circle';
  const legalFooterIcon = settings?.['about_legal_footer_icon'] ?? 'file-text';

  const legalItems = readList(settings, 'about_legal_list').map((item) => ({
    label: language === 'id' ? (item.label_id || item.label_en) : (item.label_en || item.label_id),
    value: language === 'id' ? (item.value_id || item.value_en) : (item.value_en || item.value_id),
  }));

  const visionTitleText = settings?.[`about_vision_title_${language}`] ?? settings?.['about_vision_title'] ?? currentT.purpose.visi.title;
  const missionTitleText = settings?.[`about_mission_title_${language}`] ?? settings?.['about_mission_title'] ?? currentT.purpose.misi.title;
  const purposeLinkText = settings?.['about_purpose_link_text'] ?? 'indiekraf.com';
  const purposeLinkUrl = settings?.['about_purpose_link_url'] ?? 'https://indiekraf.com';
  const purposeLinkIcon = settings?.['about_purpose_link_icon'] ?? 'globe';

  const visionIcon = settings?.['about_vision_icon'] ?? 'eye';
  const missionIcon = settings?.['about_mission_icon'] ?? 'compass';

  const renderPurposeIcon = () => {
    return renderIcon(purposeLinkIcon, "w-4 h-4 text-[#0A2472]/60 shrink-0");
  };

  const renderIcon = (iconName: string, className: string) => {
    const Icon = siteIcon(iconName, CheckCircle2);
    return <Icon className={className} />;
  };

  const subtleFadeUp = {
    hidden: { opacity: 0, y: 28, scale: 0.99 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } 
    }
  };

  const staggerSettings = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // JIKA INGIN MENGGANTI FOTO HERO SECARA MANUAL:
  // 1. Upload file foto Anda (misal: "about-hero.jpg") ke dalam folder '/public/' lewat file explorer di sebelah kiri.
  // 2. Ubah nilai di bawah ini dari URL Unsplash menjadi: "/about-hero.jpg"
  const heroPhoto = settings['about_hero_image'] || "/gambar.jpg";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white min-h-screen relative overflow-x-clip selection:bg-blue-100 selection:text-blue-950" 
      id="about-page-root"
    >
      
      <PageHeader
        badge={settings[`about_page_badge_${isEn ? 'en' : 'id'}`]}
        title={currentT.heroTitle}
        highlight={currentT.heroTitleHighlight}
        subtitle={currentT.heroDesc}
      >
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-[#0A2472]">
          {[
            { label: currentT.stats.est, icon: Calendar },
            { label: currentT.stats.location, icon: MapPin },
            { label: currentT.stats.projects, icon: Zap },
            { label: currentT.stats.clients, icon: Users }
          ].map(({ label, icon: Icon }, i) => (
            <li key={i} className="inline-flex items-center gap-2">
              <Icon className="w-4 h-4 text-blue-600" />
              {label}
            </li>
          ))}
        </ul>
      </PageHeader>

      {/* 2. LEADERSHIP & PURPOSE - BALANCED & BORDERLESS CHAPTER */}
      <section className="w-full relative bg-tint overflow-hidden py-12 md:py-16 flex flex-col justify-center" id="about-leaders-purpose">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="space-y-10 lg:space-y-12 w-full">

          {/* Foto utama dari CMS */}
          <img
            id="about-photo"
            src={heroPhoto}
            alt={language === 'id' ? 'Kegiatan Indiekraf' : 'Indiekraf activity'}
            referrerPolicy="no-referrer"
            className="site-card block w-full aspect-[16/9] md:aspect-[3/1] object-cover"
            onError={e => {
              (e.target as HTMLImageElement).src = '/gambar.jpg';
            }}
          />
          
          {/* LEFT: BOARD OF DIRECTORS */}
          <motion.div 
            id="about-leaders"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            variants={staggerSettings}
            className="space-y-6"
          >
            <motion.div variants={subtleFadeUp} className="space-y-1.5">
              <span className="site-eyebrow block">
                {leadershipTagText}
              </span>
              <h2 className="text-section font-sans font-extrabold text-[#0A2472] tracking-tight leading-tight">
                {leadershipTitleText}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                {leadershipSubtitleText}
              </p>
            </motion.div>

            {/* Profiles - Clean Floating Cards mapped from leadershipList with exact row-aligned height */}
            <div className={`grid gap-6 ${leadershipList.length > 1 ? 'md:grid-cols-2' : ''} ${leadershipList.length > 2 ? 'lg:grid-cols-3' : ''}`}>
              {leadershipList.map((leader: any, index: number) => {
                const role = language === 'id' ? (leader.role_id || leader.role_en || 'Leader') : (leader.role_en || leader.role_id || 'Leader');
                const subtitle = language === 'id' ? (leader.subtitle_id || leader.subtitle_en || '') : (leader.subtitle_en || leader.subtitle_id || '');
                // Jabatan yang sama tidak ditulis dua kali.
                const showSubtitle = subtitle.trim() !== '' && subtitle.trim().toLowerCase() !== role.trim().toLowerCase();
                return (
                <motion.div 
                  key={index}
                  variants={subtleFadeUp}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className="site-card p-6 flex items-center gap-4 sm:gap-6 relative overflow-hidden group"
                >
                  {/* Foto */}
                  <div className="w-20 h-20 sm:w-32 sm:h-32 rounded-full p-[3px] bg-gradient-to-tr from-[#0A2472]/20 via-blue-400/30 to-[#38BDF8]/30 group-hover:from-[#0A2472] group-hover:to-[#38BDF8] transition-all duration-500 shrink-0 shadow-md">
                    <div className="w-full h-full rounded-full overflow-hidden bg-slate-50 flex items-center justify-center text-[#0A2472] font-sans font-bold text-sub relative">
                      <span className="bg-gradient-to-tr from-[#0A2472] to-blue-700 bg-clip-text text-transparent">{leader.initials || (leader.name ? leader.name.substring(0, 2).toUpperCase() : 'LD')}</span>
                      {leader.image && (
                        <img 
                          src={leader.image} 
                          alt={leader.name} 
                          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      )}
                    </div>
                  </div>

                  {/* Nama, jabatan, email */}
                  <div className="min-w-0 flex-1 text-left">
                    <h3 className="font-sans font-bold text-[#0A2472] text-sub leading-snug break-words group-hover:text-blue-900 transition-colors">
                      {leader.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-blue-600 leading-snug">
                      {role}
                    </p>
                    {showSubtitle && (
                      <p className="mt-0.5 text-sm text-slate-600 font-medium leading-snug">
                        {subtitle}
                      </p>
                    )}
                    {leader.email && (
                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(leader.email)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 max-w-full text-sm font-medium text-slate-600 hover:text-[#0A2472] hover:underline transition-colors duration-200"
                      >
                        <Mail className="w-4 h-4 shrink-0" />
                        <span className="truncate">{leader.email}</span>
                      </a>
                    )}
                  </div>
                </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT: PURPOSE (VISION & MISSION) */}
          <motion.div 
            id="about-purpose"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            variants={staggerSettings}
            className="space-y-6"
          >
            <motion.div variants={subtleFadeUp} className="space-y-1.5">
              <span className="site-eyebrow block">
                {currentT.purpose.tag}
              </span>
              <h2 className="text-section font-sans font-extrabold text-[#0A2472] tracking-tight leading-tight">
                {currentT.purpose.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                {currentT.purpose.subtitle}
              </p>
            </motion.div>

            {/* Visi lalu Misi, masing-masing selebar halaman: judul di kiri, isi di kanan */}
            <div className="space-y-6">
              {/* Visi */}
              <motion.div 
                variants={subtleFadeUp}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="site-card p-6 md:p-8 relative overflow-hidden group grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-4 lg:gap-10"
              >
                <div className="flex items-start gap-4">
                  <div className="site-icon">
                    {renderIcon(visionIcon, "w-5 h-5")}
                  </div>
                  <div className="min-w-0">
                    <span className="site-eyebrow block">
                      {currentT.purpose.visi.tag}
                    </span>
                    <h3 className="mt-0.5 font-sans font-bold text-[#0A2472] text-sub leading-snug group-hover:text-blue-900 transition-colors">
                      {visionTitleText}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {currentT.purpose.visi.desc}
                </p>
              </motion.div>

              {/* Misi */}
              <motion.div 
                variants={subtleFadeUp}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="site-card p-6 md:p-8 relative overflow-hidden group grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-4 lg:gap-10"
              >
                <div className="flex items-start gap-4">
                  <div className="site-icon">
                    {renderIcon(missionIcon, "w-5 h-5")}
                  </div>
                  <div className="min-w-0">
                    <span className="site-eyebrow block">
                      {currentT.purpose.misi.tag}
                    </span>
                    <h3 className="mt-0.5 font-sans font-bold text-[#0A2472] text-sub leading-snug group-hover:text-blue-900 transition-colors">
                      {missionTitleText}
                    </h3>
                  </div>
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                  {currentT.purpose.misi.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                      <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 mt-px text-blue-600">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="min-w-0">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

            </div>

            <motion.div variants={subtleFadeUp}>
              <a href={webUrl(purposeLinkUrl)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2472]/70 hover:text-[#0A2472] hover:underline transition-colors duration-200">
                {renderPurposeIcon()}
                {purposeLinkText}
              </a>
            </motion.div>
          </motion.div>
          </div>
        </div>
      </section>

      {/* 3. LEGALITY SECTION - SIDE-BY-SIDE INTEGRATED DATASHEET */}
      <section className="w-full relative bg-white py-12 md:py-16 flex flex-col justify-center" id="about-legal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-120px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            
            {/* Left Narrative with Entrance Animation */}
            <motion.div 
              initial={{ opacity: 0, x: -30, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-6 lg:gap-12 lg:items-end"
            >
              <div className="space-y-2">
                <div className="site-eyebrow flex items-center gap-1.5">
                  {renderIcon(legalTagIcon, "w-3.5 h-3.5 text-blue-600")}
                  {legalTagText}
                </div>

                <h2 className="text-section font-sans font-extrabold text-[#0A2472] tracking-tight leading-tight">
                  {legalTitleText}
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed max-w-lg">
                  {legalDescText}
                </p>
              </div>

              {/* Verified Security Card with Delayed Fade-in */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="site-card p-4 flex items-center gap-3"
              >
                <div className="site-icon">
                  {renderIcon(legalAlertIcon, "w-4.5 h-4.5")}
                </div>
                <div className="space-y-0.5">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {legalAlertText}
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Content - Structured Corporate Specifications Board with Entrance Animation */}
            <motion.div 
              initial={{ opacity: 0, x: 30, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex"
            >
              <div className="site-card w-full p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group">
                <div className="relative z-10 space-y-6 w-full">
                  {/* Board Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-slate-200/80 gap-3">
                    <div className="space-y-1">
                      <h4 className="text-sub font-bold text-[#0A2472] font-sans">{legalLedgerName}</h4>
                    </div>
                  </div>

                  {/* Grid of Credentials - 2 Columns Layout */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
                    {legalItems.map((item, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ delay: 0.1 * idx + 0.2, duration: 0.4 }}
                        className={`space-y-1 min-w-0 ${idx === legalItems.length - 1 ? `${legalItems.length % 2 === 1 ? 'sm:col-span-2' : ''} ${['lg:col-span-4', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-1'][idx % 4]}` : ''}`}
                      >
                        <div className="text-xs text-slate-600">
                          {item.label}
                        </div>
                        <div className="text-sm text-[#0A2472] font-bold tracking-tight leading-snug break-words">
                          {item.value}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Board Footer */}
                <div className="relative z-10 mt-6 pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 w-full">
                  <span>{legalLedgerFooterLeft}</span>
                  {legalLedgerFooterRight && (
                    <span className="text-[#0A2472]/60 font-semibold flex items-center gap-1.5">
                      {renderIcon(legalFooterIcon, "w-3.5 h-3.5 text-[#0A2472]/50")}
                      {legalLedgerFooterRight}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* 4. METHODOLOGY & APPROACH SECTION */}
      <section className="w-full relative bg-tint py-12 md:py-16 flex flex-col justify-center" id="about-workflow">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 w-full"
        >
          
          {/* Header titles */}
          <div className="text-left max-w-3xl space-y-3">
            
            <h2 className="text-section font-sans font-extrabold text-[#0A2472] tracking-tight leading-tight">
              {language === 'id' 
                ? (settings['about_approach_title_id'] ?? currentT.howWeWork.title) 
                : (settings['about_approach_title_en'] ?? currentT.howWeWork.title)}
            </h2>
 
            <p className="text-sm text-slate-600 leading-relaxed">
              {language === 'id' 
                ? (settings['about_approach_subtitle_id'] ?? currentT.howWeWork.subtitle) 
                : (settings['about_approach_subtitle_en'] ?? currentT.howWeWork.subtitle)}
            </p>
          </div>
 
          {/* 4 Steps - Borderless Minimal Grid Card with smooth scale-ups */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-120px" }}
            variants={staggerSettings}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {currentT.howWeWork.steps.map((step, idx) => {
              const stepNum = idx + 1;
              const StepIcon = siteIcon(settings[`about_approach_${stepNum}_icon`], Lightbulb);
              
              const stepTitle = language === 'id' 
                ? (settings[`about_approach_${stepNum}_title_id`] ?? step.title) 
                : (settings[`about_approach_${stepNum}_title_en`] ?? step.title);
              const stepDesc = language === 'id' 
                ? (settings[`about_approach_${stepNum}_desc_id`] ?? step.desc) 
                : (settings[`about_approach_${stepNum}_desc_en`] ?? step.desc);
 
              return (
                <motion.div
                  key={idx}
                  variants={subtleFadeUp}
                  whileHover={{ y: -4, transition: { duration: 0.3 } }}
                  className="site-card p-6 flex flex-col space-y-4"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-slate-600">
                      {step.num}
                    </span>
                    <div className="site-icon">
                      <StepIcon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-sans font-bold text-sub text-[#0A2472]">
                      {stepTitle}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {stepDesc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

        </motion.div>
      </section>

      {/* 5. PARTNERS & CLIENTS SEGMENTS */}
      <section className="w-full relative bg-tint pb-12 md:pb-16" id="about-clients">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 w-full"
        >
          
          {/* Header Row at the top */}
          <div className="space-y-3 text-left max-w-3xl">
            <h2 className="text-section font-sans font-extrabold text-[#0A2472] tracking-tight leading-tight">
              {currentT.clientsServed.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {currentT.clientsServed.subtitle}
            </p>
          </div>

          {/* Clean split layout with 1:1 columns and aligned cards and image heights */}
          <div className="grid grid-cols-1 gap-8 lg:gap-12 items-stretch">
            
            {/* Left lists cards */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-120px" }}
              variants={staggerSettings}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6"
              id="clients-segments-list"
            >
              {currentT.clientsServed.items.map((item, idx, items) => (
                  <motion.div
                    key={idx}
                    variants={subtleFadeUp}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className={`site-card p-6 flex items-start gap-4 ${items.length % 3 === 2 && idx >= items.length - 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}
                  >
                    <div className="site-icon">
                      {renderIcon(item.iconName, "w-5 h-5")}
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="font-sans font-bold text-sub text-[#0A2472]">
                        {item.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
            </motion.div>

          </div>

        </motion.div>
      </section>

    </motion.div>
  );
}

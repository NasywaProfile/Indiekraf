import React from 'react';
import { motion } from 'motion/react';
import { Check, Users, Zap, Building, Mail, Briefcase, CheckCircle2, Calendar, MapPin } from 'lucide-react';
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

  // Bagian muncul sekali saat digulir. Isi daftar dari CMS jangan diberi animasi satu per satu:
  // baris yang baru dimuat setelah bagian tampil akan tetap tersembunyi.
  const reveal = {
    initial: 'hidden',
    whileInView: 'visible',
    viewport: { once: true, amount: 0.15 },
    variants: { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }
  };

  // Semua bagian memakai lebar dan garis tepi yang sama.
  const wrapClass = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full';

  const sectionHead = (tag: React.ReactNode, title: string, desc: string, center = true) => (
    <motion.div variants={subtleFadeUp} className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {tag && <div className="site-eyebrow mb-1.5">{tag}</div>}
      <h2 className="text-section font-extrabold text-[#0A2472] tracking-tight text-balance">{title}</h2>
      {desc && <p className="mt-2 text-sm text-slate-600 leading-relaxed text-pretty">{desc}</p>}
    </motion.div>
  );

  const heroPhotos: string[] = readList(settings, 'about_hero_photos').slice(0, 5);
  const middle = (heroPhotos.length - 1) / 2;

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
        below={
          <div id="about-photo" className="mx-auto mt-10 flex max-w-[1600px] items-end justify-center gap-2 px-4 sm:gap-4 sm:px-6">
            {heroPhotos.map((photo, i) => (
              <img
                key={photo + i}
                src={photo}
                alt={language === 'id' ? 'Kegiatan Indiekraf' : 'Indiekraf activity'}
                referrerPolicy="no-referrer"
                // Foto di tengah paling tinggi; di HP hanya tiga foto pertama yang tampil.
                className={`min-w-0 flex-1 rounded-t-box object-cover ${i > 2 ? 'hidden sm:block' : ''} ${
                  heroPhotos.length === 1 ? 'h-44 max-w-5xl sm:h-72' : Math.abs(i - middle) < 1 ? 'h-36 sm:h-52 lg:h-64' : 'h-28 sm:h-44 lg:h-52'
                }`}
                onError={e => {
                  const img = e.currentTarget;
                  if (!img.src.endsWith('/gambar.jpg')) img.src = '/gambar.jpg';
                }}
              />
            ))}
          </div>
        }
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

      {/* 2. PIMPINAN: judul di kiri, orang di kanan */}
      <section className="w-full bg-white py-14 md:py-20" id="about-leaders-purpose">
        <motion.div id="about-leaders" {...reveal} className={`${wrapClass} grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16`}>
          {sectionHead(leadershipTagText, leadershipTitleText, leadershipSubtitleText, false)}

          <motion.div variants={subtleFadeUp} className={`grid gap-8 min-w-0 ${leadershipList.length > 1 ? 'md:grid-cols-2' : ''}`}>
            {leadershipList.map((leader: any, index: number) => {
              const role = language === 'id' ? (leader.role_id || leader.role_en || 'Leader') : (leader.role_en || leader.role_id || 'Leader');
              const subtitle = language === 'id' ? (leader.subtitle_id || leader.subtitle_en || '') : (leader.subtitle_en || leader.subtitle_id || '');
              // Jabatan yang sama tidak ditulis dua kali.
              const showSubtitle = subtitle.trim() !== '' && subtitle.trim().toLowerCase() !== role.trim().toLowerCase();
              return (
                <div key={index} className="flex items-center gap-5 min-w-0">
                  <div className="relative grid h-28 w-28 shrink-0 place-items-center overflow-hidden rounded-box bg-blue-50 text-section font-bold text-[#0A2472] sm:h-32 sm:w-32">
                    {leader.initials || (leader.name ? leader.name.substring(0, 2).toUpperCase() : 'LD')}
                    {leader.image && (
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="absolute inset-0 h-full w-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sub font-bold text-[#0A2472] break-words">{leader.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-blue-600 leading-snug">{role}</p>
                    {showSubtitle && <p className="mt-0.5 text-sm text-slate-600 leading-snug">{subtitle}</p>}
                    {leader.email && (
                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(leader.email)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex max-w-full items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0A2472] hover:underline"
                      >
                        <Mail className="w-4 h-4 shrink-0" />
                        <span className="truncate">{leader.email}</span>
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* 3. VISI DAN MISI: satu panel, visi biru tua di kiri dan misi di kanan */}
      <section className="w-full bg-tint py-14 md:py-20" id="about-purpose">
        <motion.div {...reveal} className={`${wrapClass} space-y-8`}>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            {sectionHead(currentT.purpose.tag, currentT.purpose.title, currentT.purpose.subtitle, false)}
            {purposeLinkText && (
              <a href={webUrl(purposeLinkUrl)} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#0A2472] hover:underline">
                {renderIcon(purposeLinkIcon, "w-4 h-4 shrink-0")}
                {purposeLinkText}
              </a>
            )}
          </div>

          <motion.div variants={subtleFadeUp} className="site-card grid overflow-hidden lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="flex flex-col bg-[#0A2472] p-6 text-white md:p-10">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-blue-200">
                {renderIcon(visionIcon, "w-4 h-4 shrink-0")}
                {currentT.purpose.visi.tag}
              </div>
              <h3 className="mt-2 text-section font-extrabold tracking-tight">{visionTitleText}</h3>
              <p className="mt-4 text-sub leading-relaxed text-blue-100">{currentT.purpose.visi.desc}</p>
              {/* Ikon logo Indiekraf versi putih, hanya saat panelnya tinggi */}
              <svg aria-hidden="true" viewBox="32 54.5 136 90.5" fill="#fff" className="mt-auto hidden w-52 self-end pt-10 lg:block">
                <path d="M32 76.5a22 22 0 0 1 22-22h22.5V123a22 22 0 0 1-22 22H32z" />
                <path fillOpacity=".88" d="M77 76.5a22 22 0 0 1 22-22h22V123a22 22 0 0 1-22 22H77z" />
                <path fillOpacity=".78" d="M121.500 76.500a22 22 0 0 1 22-22H168v24a22 22 0 0 1-22 22h-24.500z" />
                <path fillOpacity=".6" d="M121.500 100.500H146a22 22 0 0 1 22 22V145h-24.500a22 22 0 0 1-22-22z" />
              </svg>
            </div>

            <div className="p-6 md:p-10">
              <div className="site-eyebrow flex items-center gap-2">
                {renderIcon(missionIcon, "w-4 h-4 shrink-0")}
                {currentT.purpose.misi.tag}
              </div>
              <h3 className="mt-2 text-section font-extrabold tracking-tight text-[#0A2472]">{missionTitleText}</h3>
              <ul className="mt-3 divide-y divide-slate-200">
                {currentT.purpose.misi.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3 py-4 text-sm leading-relaxed text-slate-600 last:pb-0">
                    <Check className="mt-1 w-4 h-4 shrink-0 text-blue-600" />
                    <span className="min-w-0">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 4. PENDEKATAN: satu panel dibagi empat */}
      <section className="w-full bg-white py-14 md:py-20" id="about-workflow">
        <motion.div {...reveal} className={wrapClass}>
          {sectionHead(
            null,
            settings[`about_approach_title_${language}`] ?? currentT.howWeWork.title,
            settings[`about_approach_subtitle_${language}`] ?? currentT.howWeWork.subtitle
          )}

          {/* Garis pemisah berasal dari celah 1px di atas latar abu-abu */}
          <div className="mt-10 grid gap-px overflow-hidden rounded-box border border-[#dbe2ec] bg-[#dbe2ec] sm:grid-cols-2 lg:grid-cols-4">
            {currentT.howWeWork.steps.map((step, idx) => {
              const key = `about_approach_${idx + 1}`;
              return (
                <div key={idx} className="bg-white">
                  <motion.div variants={subtleFadeUp} className="flex gap-4 p-5 sm:block sm:p-7">
                    <div className="site-icon">{renderIcon(settings[`${key}_icon`] || 'lightbulb', "w-5 h-5")}</div>
                    <div className="min-w-0">
                      <h3 className="text-sub font-bold text-[#0A2472] sm:mt-5">{settings[`${key}_title_${language}`] ?? step.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{settings[`${key}_desc_${language}`] ?? step.desc}</p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* 5. SIAPA YANG DILAYANI: ikon berjajar di tengah, tanpa kotak */}
      <section className="w-full bg-tint py-14 md:py-20" id="about-clients">
        <motion.div {...reveal} className={wrapClass}>
          {sectionHead(null, currentT.clientsServed.title, currentT.clientsServed.subtitle)}

          <motion.ul variants={subtleFadeUp} className="mt-10 flex flex-wrap justify-center gap-y-7 sm:-mx-3 sm:gap-y-10" id="clients-segments-list">
            {currentT.clientsServed.items.map((item, idx) => (
              <li key={idx} className="flex w-full items-start gap-4 sm:w-1/3 sm:flex-col sm:items-center sm:gap-0 sm:px-3 sm:text-center lg:w-1/5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0A2472] text-white sm:h-14 sm:w-14">
                  {renderIcon(item.iconName, "w-5 h-5")}
                </span>
                <div className="min-w-0">
                  <h3 className="text-sub font-bold text-[#0A2472] text-balance sm:mt-4">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 text-pretty">{item.desc}</p>
                </div>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </section>

      {/* 6. LEGALITAS: keterangan di kiri, tabel data di kanan */}
      <section className="w-full bg-white py-14 md:py-20" id="about-legal">
        <motion.div {...reveal} className={`${wrapClass} grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16`}>
          <motion.div variants={subtleFadeUp}>
            <p className="site-eyebrow flex items-center gap-1.5">
              {renderIcon(legalTagIcon, "w-3.5 h-3.5 shrink-0")}
              {legalTagText}
            </p>
            <h2 className="mt-1.5 text-section font-extrabold text-[#0A2472] tracking-tight text-balance">{legalTitleText}</h2>
            <p className="mt-3 max-w-xl text-sm text-slate-600 leading-relaxed">{legalDescText}</p>
            {legalAlertText && (
              <p className="mt-5 flex max-w-xl items-start gap-2.5 text-sm font-medium leading-relaxed text-[#0A2472]">
                {renderIcon(legalAlertIcon, "mt-0.5 w-4 h-4 shrink-0 text-blue-600")}
                <span className="min-w-0">{legalAlertText}</span>
              </p>
            )}
          </motion.div>

          <motion.div variants={subtleFadeUp} className="min-w-0 rounded-box bg-[#eff4fd] p-5 sm:p-8">
            <h3 className="pb-3 text-sub font-bold text-[#0A2472]">{legalLedgerName}</h3>
            <dl className="divide-y divide-[#d3deef] border-t border-[#d3deef]">
              {legalItems.map((item, idx) => (
                <div key={idx} className="grid gap-x-6 gap-y-0.5 py-3 text-sm sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                  <dt className="text-slate-600">{item.label}</dt>
                  <dd className="font-semibold text-[#0A2472] break-words">{item.value}</dd>
                </div>
              ))}
            </dl>
            {(legalLedgerFooterLeft || legalLedgerFooterRight) && (
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-[#d3deef] pt-3 text-xs text-slate-600">
                <span>{legalLedgerFooterLeft}</span>
                {legalLedgerFooterRight && (
                  <span className="flex items-center gap-1.5 font-semibold">
                    {renderIcon(legalFooterIcon, "w-3.5 h-3.5 shrink-0")}
                    {legalLedgerFooterRight}
                  </span>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      </section>

    </motion.div>
  );
}

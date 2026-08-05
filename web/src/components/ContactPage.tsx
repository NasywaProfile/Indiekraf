import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Mail, 
  Clock, 
  Instagram, 
  Linkedin, 
  Send, 
  ArrowUpRight, 
  MessageSquare,
  Sparkles,
  ChevronDown,
  ExternalLink,
  ArrowRight,
  Building,
  Home,
  Inbox,
  Calendar,
  Watch
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';


export const ContactPage: React.FC = () => {
  const { language, settings } = useLanguage();
  const [selectedService, setSelectedService] = useState('');

  // Collaboration Brief Form States
  const [name, setName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [details, setDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEn = (language || '').toLowerCase().startsWith('en');

  const t = {
    id: {
      badge: settings['contact_hero_badge_id'] || settings['contact_hero_badge'] || 'HUBUNGI KAMI',
      title: settings['contact_hero_title_id'] || settings['contact_hero_title'] || 'Mari Hubungkan Ide Hebat Anda',
      titleHighlight: 'Dengan Ekosistem Kreatif Kami',
      subtitle: settings['contact_hero_subtitle_id'] || settings['contact_hero_subtitle'] || 'Pintu kami selalu terbuka lebar. Apakah Anda ingin mengembangkan website premium, menerbitkan siaran pers bisnis, menyelenggarakan pelatihan SDM, atau sekadar berdiskusi santai di Malang Creative Center.',
      repTitle: settings['contact_rep_title_id'] || 'Saluran Komunikasi Resmi',
      repSubtitle: settings['contact_rep_subtitle_id'] || 'Pilih metode komunikasi yang paling nyaman bagi Anda. Tim kami siap memberikan pelayanan terbaik.',
      office: settings['contact_office_label_id'] || 'KANTOR PUSAT',
      officeName: settings['contact_office_name'] || 'Telkom AI Center Malang',
      officeAddr: settings['contact_address'] || 'Jl. Jenderal Basuki Rahmat No.7-9, Kauman, Kec. Klojen, Kota Malang, Jawa Timur 65119',
      directions: 'Buka Petunjuk Arah',
      emailLabel: settings['contact_email_label_id'] || 'EMAIL UTAMA',
      hoursLabel: settings['contact_hours_label_id'] || 'WAKTU OPERASIONAL',
      hoursValue: settings['contact_hours_val_id'] || 'Senin - Jumat 08:30 WIB - 17:00 WIB',
      socialLabel: 'MEDIA SOSIAL KAMI',
      socialSub: 'Ikuti perkembangan ekosistem industri kreatif terbaru setiap harinya.',
      formBadge: settings['contact_form_badge_id'] || 'KONSULTASI',
      formTitle: settings['contact_form_title_id'] || 'Tulis Kebutuhan Proyek Kreatif Anda',
      formSub: settings['contact_form_sub_id'] || 'Isi brief singkat di bawah ini, dan koordinator dari pilar layanan terkait akan merespons dalam kurang dari 4 jam kerja.',
      labelName: settings['contact_form_label_name_id'] || 'NAMA LENGKAP ANDA',
      labelEmail: settings['contact_form_label_email_id'] || 'ALAMAT EMAIL AKTIF',
      labelWa: settings['contact_form_label_wa_id'] || 'NOMOR WHATSAPP',
      labelService: settings['contact_form_label_service_id'] || 'LAYANAN YANG DIINGINKAN',
      labelDetail: settings['contact_form_label_detail_id'] || 'DETAIL RENCANA / PERTANYAAN PROYEK',
      placeholderName: settings['contact_form_placeholder_name_id'] || 'Masukkan nama...',
      placeholderEmail: settings['contact_form_placeholder_email_id'] || 'nama@perusahaan.com',
      placeholderWa: settings['contact_form_placeholder_wa_id'] || 'Contoh: 08123456789',
      submitBtn: settings['contact_form_submit_id'] || 'Kirim Formulir Brief Kolaborasi',
      bottomBadge: settings['cta_badge_id'] || settings['cta_badge'] || "Mari Bekerja Sama",
      bottomTitle: settings['cta_title_id'] || settings['cta_title'] || 'Siap Membangun Sesuatu yang Luar Biasa?',
      bottomSub: settings['cta_subtitle_id'] || settings['cta_subtitle'] || 'Hubungi Tim Indiekraf Untuk Konsultasi Layanan, Request Proposal, dan Estimasi Biaya.',
      waBtn: settings['cta_whatsapp_id'] || settings['cta_wa_id'] || 'Chat WhatsApp'
    },
    en: {
      badge: settings['contact_hero_badge_en'] || 'CONTACT US',
      title: settings['contact_hero_title_en'] || 'Let’s Connect Your Great Ideas',
      titleHighlight: 'With Our Creative Ecosystem',
      subtitle: settings['contact_hero_subtitle_en'] || 'Our doors are always wide open. Whether you want to develop a premium website, publish business press releases, organize HR training, or just have a warm coffee discussion at Malang Creative Center.',
      repTitle: settings['contact_rep_title_en'] || 'Official Communication Channels',
      repSubtitle: settings['contact_rep_subtitle_en'] || 'Choose the communication method most comfortable for you. Our team is ready to provide excellent service.',
      office: settings['contact_office_label_en'] || 'HEADQUARTERS',
      officeName: settings['contact_office_name'] || 'Telkom AI Center Malang',
      officeAddr: settings['contact_address'] || 'Jl. Jenderal Basuki Rahmat No.7-9, Kauman, Kec. Klojen, Kota Malang, Jawa Timur 65119',
      directions: 'Open Directions',
      emailLabel: settings['contact_email_label_en'] || 'MAIN EMAIL',
      hoursLabel: settings['contact_hours_label_en'] || 'OPERATIONAL HOURS',
      hoursValue: settings['contact_hours_val_en'] || 'Monday – Friday, 08:30–17:00 WIB (Western Indonesia Time)',
      socialLabel: 'OUR SOCIAL MEDIA',
      socialSub: 'Follow the latest developments of the creative industry ecosystem every day.',
      formBadge: settings['contact_form_badge_en'] || 'CONSULTATION',
      formTitle: settings['contact_form_title_en'] || 'Write Your Creative Project Needs',
      formSub: settings['contact_form_sub_en'] || 'Fill in the brief below, and a specialist coordinator from the relevant service pillar will respond in less than 4 working hours.',
      labelName: settings['contact_form_label_name_en'] || 'YOUR FULL NAME',
      labelEmail: settings['contact_form_label_email_en'] || 'ACTIVE EMAIL ADDRESS',
      labelWa: settings['contact_form_label_wa_en'] || 'WHATSAPP NUMBER',
      labelService: settings['contact_form_label_service_en'] || 'DESIRED SERVICE',
      labelDetail: settings['contact_form_label_detail_en'] || 'PROJECT DETAILS / INQUIRIES',
      placeholderName: settings['contact_form_placeholder_name_en'] || 'Enter name...',
      placeholderEmail: settings['contact_form_placeholder_email_en'] || 'name@company.com',
      placeholderWa: settings['contact_form_placeholder_wa_en'] || 'Example: 08123456789',
      submitBtn: settings['contact_form_submit_en'] || 'Submit Collaboration Brief Form',
      bottomBadge: settings['cta_badge_en'] || "Let's work together",
      bottomTitle: settings['cta_title_en'] || 'Ready To Build Something Great?',
      bottomSub: settings['cta_subtitle_en'] || 'Contact the Indiekraf Team for Service Consultation, Proposal Requests, and Cost Estimation.',
      waBtn: settings['cta_whatsapp_en'] || settings['cta_wa_en'] || 'Chat WhatsApp'
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !clientEmail.trim() || !whatsapp.trim() || !selectedService || !details.trim()) {
      alert(language === 'id' ? 'Semua field formulir wajib diisi!' : 'All form fields are required!');
      return;
    }

    const targetEmail = settings['email_destination_contact'] || settings['contact_email'] || 'fikar@indiekraf.com';
    const subject = encodeURIComponent(`[BRIEF KOLABORASI] ${selectedService} - ${name}`);
    const body = encodeURIComponent(`Halo Tim Indiekraf,\n\nBerikut pengajuan Brief Kolaborasi dari kami:\n\n• Nama Lengkap: ${name}\n• Alamat Email: ${clientEmail}\n• Nomor WhatsApp: ${whatsapp}\n• Layanan Diinginkan: ${selectedService}\n\nDetail Rencana & Pertanyaan Proyek:\n${details}\n\nTerima kasih.`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(targetEmail)}&su=${subject}&body=${body}`;

    // Open Gmail composer strictly in a new tab without redirecting current web page
    window.open(gmailUrl, '_blank');

    setIsSubmitting(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email: clientEmail,
          whatsapp,
          service: selectedService,
          details,
        }),
      }).catch(() => {});

      alert(language === 'id' ? 'Formulir brief kolaborasi berhasil dikirim dan tab Gmail telah dibuka!' : 'Collaboration brief submitted and Gmail tab opened!');
      setName('');
      setClientEmail('');
      setWhatsapp('');
      setSelectedService('');
      setDetails('');
    } catch (error) {
      console.error(error);
      alert(isEn ? 'A system error occurred' : 'Terjadi kesalahan sistem');
    } finally {
      setIsSubmitting(false);
    }
  };

  const current = isEn ? t.en : t.id;

  const mapPosition = { lat: -7.9581746, lng: 112.6069905 }; // Telkom AI Center Malang

  const services = isEn ? [
    settings['contact_service_1_en'] || 'Indiekraf Media (Publishing & Ads)',
    settings['contact_service_2_en'] || 'Indiekraf Studio (Website & Branding)',
    settings['contact_service_3_en'] || 'Indiekraf Academy (Training & HR)',
    settings['contact_service_4_en'] || 'Indiekraf Insight (Research & Data)'
  ] : [
    settings['contact_service_1_id'] || 'Indiekraf Media (Publishing & Ads)',
    settings['contact_service_2_id'] || 'Indiekraf Studio (Website & Branding)',
    settings['contact_service_3_id'] || 'Indiekraf Academy (Training & SDM)',
    settings['contact_service_4_id'] || 'Indiekraf Insight (Research & Data)'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const ctaContainerVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        type: "spring",
        bounce: 0.15,
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  // Extracted values from CMS with fallbacks
  const contactBadge = isEn 
    ? (settings['contact_hero_badge_en'] || current.badge)
    : (settings['contact_hero_badge_id'] || settings['contact_hero_badge'] || current.badge);

  const contactTitle = isEn
    ? (settings['contact_hero_title_en'] || (current.title + ' ' + current.titleHighlight))
    : (settings['contact_hero_title_id'] || settings['contact_hero_title'] || (current.title + ' ' + current.titleHighlight));

  const contactSubtitle = isEn
    ? (settings['contact_hero_subtitle_en'] || current.subtitle)
    : (settings['contact_hero_subtitle_id'] || settings['contact_hero_subtitle'] || current.subtitle);

  const contactIconLeft = settings['contact_hero_image_left'] || settings['contact_icon_left'] || settings['contact_hero_icon_left'] || '/icon-kiri.png';
  const contactIconRight = settings['contact_hero_image_right'] || settings['contact_icon_right'] || settings['contact_hero_icon_right'] || '/icon-kanan.png';

  const repLabel = isEn ? (settings['contact_rep_label_en'] || "REPRESENTATIVE HUB") : (settings['contact_rep_label_id'] || "REPRESENTATIVE HUB");
  const repTitle = isEn ? (settings['contact_rep_title_en'] || current.repTitle) : (settings['contact_rep_title_id'] || current.repTitle);
  const repSubtitle = isEn ? (settings['contact_rep_subtitle_en'] || current.repSubtitle) : (settings['contact_rep_subtitle_id'] || current.repSubtitle);
  
  const officeLabel = isEn ? (settings['contact_office_label_en'] || current.office) : (settings['contact_office_label_id'] || current.office);
  const officeName = isEn ? (settings['contact_office_name_en'] || settings['contact_office_name'] || current.officeName) : (settings['contact_office_name_id'] || settings['contact_office_name'] || current.officeName);
  const officeAddr = isEn ? (settings['contact_address_en'] || settings['contact_address'] || current.officeAddr) : (settings['contact_address_id'] || settings['contact_address'] || current.officeAddr);
  const mapsEmbed = settings['contact_maps_embed'] || "https://www.google.com/maps/search/telkom+ai+center+malang/@-7.9581746,112.6069905,13.55z?entry=ttu&g_ep=EgoyMDI2MDcxMi4wIKXMDSoASAFQAw%3D%3D";
  
  const emailLabel = isEn ? (settings['contact_email_label_en'] || current.emailLabel) : (settings['contact_email_label_id'] || current.emailLabel);
  const emailVal = settings['contact_email'] || 'hello@indiekraf.com';
  
  const hoursLabel = isEn ? (settings['contact_hours_label_en'] || current.hoursLabel) : (settings['contact_hours_label_id'] || current.hoursLabel);
  const hoursVal = isEn ? (settings['contact_hours_val_en'] || current.hoursValue) : (settings['contact_hours_val_id'] || current.hoursValue);
  
  const formBadge = isEn ? (settings['contact_form_badge_en'] || current.formBadge) : (settings['contact_form_badge_id'] || current.formBadge);
  const formTitle = isEn ? (settings['contact_form_title_en'] || current.formTitle) : (settings['contact_form_title_id'] || current.formTitle);
  const formSub = isEn ? (settings['contact_form_sub_en'] || current.formSub) : (settings['contact_form_sub_id'] || current.formSub);
  
  const socialLabel = isEn ? (settings['contact_social_label_en'] || current.socialLabel) : (settings['contact_social_label_id'] || current.socialLabel);
  const socialSub = isEn ? (settings['contact_social_sub_en'] || current.socialSub) : (settings['contact_social_sub_id'] || current.socialSub);

  const mapsImage = settings['contact_maps_image'] || "/maps.png";
  const formLabelName = isEn ? (settings['contact_form_label_name_en'] || current.labelName) : (settings['contact_form_label_name_id'] || current.labelName);
  const formPlaceholderName = isEn ? (settings['contact_form_placeholder_name_en'] || current.placeholderName) : (settings['contact_form_placeholder_name_id'] || current.placeholderName);
  const formLabelEmail = isEn ? (settings['contact_form_label_email_en'] || current.labelEmail) : (settings['contact_form_label_email_id'] || current.labelEmail);
  const formPlaceholderEmail = isEn ? (settings['contact_form_placeholder_email_en'] || current.placeholderEmail) : (settings['contact_form_placeholder_email_id'] || current.placeholderEmail);
  const formLabelWa = isEn ? (settings['contact_form_label_wa_en'] || current.labelWa) : (settings['contact_form_label_wa_id'] || current.labelWa);
  const formPlaceholderWa = isEn ? (settings['contact_form_placeholder_wa_en'] || current.placeholderWa) : (settings['contact_form_placeholder_wa_id'] || current.placeholderWa);
  const formLabelService = isEn ? (settings['contact_form_label_service_en'] || current.labelService) : (settings['contact_form_label_service_id'] || current.labelService);
  const formLabelDetail = isEn ? (settings['contact_form_label_detail_en'] || current.labelDetail) : (settings['contact_form_label_detail_id'] || current.labelDetail);
  const formBtn = isEn ? (settings['contact_form_btn_en'] || settings['contact_form_submit_en'] || current.submitBtn) : (settings['contact_form_btn_id'] || settings['contact_form_submit_id'] || current.submitBtn);

  const getIcon = (name: string | undefined, defaultIcon: React.ReactNode, type: 'office' | 'email' | 'hours') => {
    switch(name) {
      case 'Building': return <Building className="w-6 h-6 text-blue-600" />;
      case 'Home': return <Home className="w-6 h-6 text-blue-600" />;
      case 'MapPin': return <MapPin className="w-6 h-6 text-blue-600" />;
      case 'Mail': return <Mail className="w-5 h-5 text-blue-600" />;
      case 'Send': return <Send className="w-5 h-5 text-blue-600" />;
      case 'Inbox': return <Inbox className="w-5 h-5 text-blue-600" />;
      case 'Clock': return <Clock className="w-5 h-5 text-orange-600" />;
      case 'Calendar': return <Calendar className="w-5 h-5 text-orange-600" />;
      case 'Watch': return <Watch className="w-5 h-5 text-orange-600" />;
      default: return defaultIcon;
    }
  };

  return (
    <div className="w-full bg-[#f8fafc] min-h-screen overflow-x-hidden font-sans">
      {/* 1. Header Section */}
      <section 
        className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 flex flex-col justify-center items-center overflow-hidden bg-white"
      >
        {/* Floating Icons */}
        <div className="absolute inset-0 z-10 pointer-events-none hidden md:block" style={{ perspective: '1000px' }}>
          {[
            { src: contactIconLeft, alt: 'Icon Kiri', className: 'top-[35%] left-[5%] lg:left-[10%]' },
            { src: contactIconRight, alt: 'Icon Kanan', className: 'top-[30%] right-[5%] lg:right-[10%]' }
          ].map(({ src, alt, className }, index) => (
            <motion.div
              key={index}
              animate={index === 1 ? {
                y: [0, -20, 0],
                rotateX: [0, -10, 0],
                rotateY: [0, -15, 0],
                rotateZ: [0, -8, 0],
              } : {
                y: [0, -20, 0],
                rotateX: [0, 10, 0],
                rotateY: [0, 15, 0],
                rotateZ: [0, 5, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 1.5
              }}
              className={`absolute w-24 h-24 lg:w-32 lg:h-32 flex items-center justify-center drop-shadow-[0_20px_20px_rgba(0,0,0,0.15)] ${className}`}
            >
              <img 
                src={src} 
                alt={alt} 
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Main Copy Wrapper */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
          }}
          className="flex-1 flex flex-col justify-center items-center max-w-5xl mx-auto px-4 sm:px-6 relative z-20 text-center"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full mb-6 text-xs font-bold border transition-colors duration-300 bg-[#0A2472]/5 border-[#0A2472]/15 text-[#0A2472]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#0A2472] animate-pulse" />
            <span className="tracking-widest uppercase">{contactBadge}</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-black text-[#0A2472] tracking-tight leading-[1.15] max-w-4xl mx-auto"
          >
            {contactTitle}
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-sm md:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium opacity-90"
          >
            {contactSubtitle}
          </motion.p>
        </motion.div>
      </section>

      {/* 2. Main Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
        
        {/* Left Side: Info Channels */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8 flex flex-col justify-between h-full"
        >
          <div className="space-y-2">
            <p className="text-[10px] font-black tracking-widest text-blue-600 uppercase">{repLabel}</p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0A2472] tracking-tight">{repTitle}</h2>
            <p className="text-sm text-slate-500 leading-relaxed">{repSubtitle}</p>
          </div>

          {/* Cards */}
          <div className="space-y-4">
            {/* Office Card with Map */}
            <motion.div variants={itemVariants} className="bg-white p-2 rounded-[10px] border border-[#0A2472]/30 shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
              {/* Map Section */}
              <div className="w-full h-48 rounded-[10px] overflow-hidden mb-4 relative bg-slate-100">
                <img src={mapsImage} alt="Telkom AI Center Malang Map" className="w-full h-full object-cover" />
                
                {/* Floating Directions Label */}
                <div className="absolute bottom-3 right-3 z-10">
                  <a 
                    href={mapsEmbed}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white rounded-[10px] shadow-lg text-[10px] font-black text-[#0A2472] uppercase tracking-wider hover:bg-slate-50 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {current.directions}
                  </a>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-[10px] flex items-center justify-center shrink-0">
                    {getIcon(settings['contact_office_icon'], <MapPin className="w-6 h-6 text-blue-600" />, 'office')}
                  </div>
                  <div className="space-y-1">
                    <div>
                      <p className="text-[9px] font-black text-blue-500 tracking-widest uppercase mb-0.5">{officeLabel}</p>
                      <h3 className="font-bold text-[#0A2472]">{officeName}</h3>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                      {officeAddr}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Email Card */}
              <motion.div variants={itemVariants} className="bg-white p-6 rounded-[10px] border border-[#0A2472]/30 shadow-sm">
                <div className="w-10 h-10 bg-blue-50 rounded-[10px] flex items-center justify-center mb-4">
                  {getIcon(settings['contact_email_icon'], <Mail className="w-5 h-5 text-blue-600" />, 'email')}
                </div>
                <p className="text-[9px] font-black text-slate-400 tracking-widest uppercase mb-1">{emailLabel}</p>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailVal)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#0A2472] hover:text-blue-600 transition-colors inline-block"
                >
                  {emailVal}
                </a>
              </motion.div>

              {/* Hours Card */}
              <motion.div variants={itemVariants} className="bg-white p-6 rounded-[10px] border border-[#0A2472]/30 shadow-sm">
                <div className="w-10 h-10 bg-orange-50 rounded-[10px] flex items-center justify-center mb-4">
                  {getIcon(settings['contact_hours_icon'], <Clock className="w-5 h-5 text-orange-600" />, 'hours')}
                </div>
                <p className="text-[9px] font-black text-slate-400 tracking-widest uppercase mb-1">{hoursLabel}</p>
                <p className="text-[10px] font-bold text-[#0A2472] leading-tight">
                  {hoursVal}
                </p>
              </motion.div>
            </div>

            
          </div>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white p-6 md:p-10 rounded-[10px] border border-[#0A2472]/30 shadow-xl shadow-blue-900/5 flex flex-col justify-center h-full"
        >
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[10px] bg-blue-50 text-blue-600 text-[10px] font-black tracking-widest mb-4">
              {formBadge}
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0A2472] tracking-tight mb-3">
              {formTitle}
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              {formSub}
            </p>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-[#0A2472] tracking-widest">{formLabelName}</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={formPlaceholderName}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-[10px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-[#0A2472] tracking-widest">{formLabelEmail}</label>
                <input 
                  type="email" 
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder={formPlaceholderEmail}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-[10px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-[#0A2472] tracking-widest">{formLabelWa}</label>
                <input 
                  type="text" 
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder={formPlaceholderWa}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-[10px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-medium"
                />
              </div>
              <div className="space-y-2 relative">
                <label className="text-[10px] font-black text-[#0A2472] tracking-widest">{formLabelService}</label>
                <div className="relative">
                  <select 
                    required
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-[10px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-medium appearance-none cursor-pointer"
                  >
                    <option value="" disabled>{isEn ? 'Select service...' : 'Pilih layanan...'}</option>
                    {services.map((s, i) => (
                      <option key={i} value={s}>{s}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-[#0A2472] tracking-widest">{formLabelDetail}</label>
              <textarea 
                rows={3}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-[10px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-medium resize-none"
              />
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-[10px] font-black text-sm tracking-wide shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {isEn ? 'Submitting...' : 'Mengirim...'}
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  {formBtn}
                </>
              )}
            </button>
          </form>
        </motion.div>
      </section>

      {/* Social Media Card - Full Width */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 pb-16">
        <motion.div variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-[#0A2472] p-8 rounded-[10px] border border-[#0A2472]/30 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-[10px] font-black tracking-widest text-white/70 uppercase mb-1">{socialLabel}</p>
              <p className="text-sm text-white/90 font-medium">{socialSub}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a href="https://instagram.com/indiekraf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-[10px] text-sm font-bold text-white transition-colors border border-white/10">
                <Instagram className="w-4 h-4" />
                @indiekraf
              </a>
              <a href="https://linkedin.com/company/indiekraf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-[10px] text-sm font-bold text-white transition-colors border border-white/10">
                <Linkedin className="w-4 h-4" />
                Indiekraf
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      </div>
);
};

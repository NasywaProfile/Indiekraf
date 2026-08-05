import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Save, LayoutTemplate, Layers, Image as ImageIcon } from 'lucide-react';
import { useToast } from '../context/ToastContext';


const COLOR_THEMES = ['blue', 'purple', 'green', 'orange'];

const resolveCardDescription = (cardTitle: string, isEn: boolean = false): string => {
  if (!cardTitle) return '';
  const titleLower = cardTitle.toLowerCase().trim();

  // 1. Indiekraf Media
  if (titleLower.includes('adver') || titleLower.includes('iklan')) {
    return isEn
      ? 'Strategic banner placement and promotional content positioning on the main Indiekraf website to maximize your brand exposure.'
      : 'Pemasangan banner strategis dan penempatan konten promosi di situs web utama Indiekraf untuk memaksimalkan eksposur brand Anda.';
  }
  if (titleLower.includes('placement') || titleLower.includes('penempatan')) {
    return isEn
      ? 'Publication of review articles, business profiles, and press releases integrated on Indiekraf media platforms to boost credibility.'
      : 'Publikasi artikel review, profil bisnis, dan press release terintegrasi di platform media Indiekraf untuk meningkatkan kredibilitas.';
  }
  if (titleLower.includes('press') || titleLower.includes('rilis')) {
    return isEn
      ? 'Distribution of official company updates, new product launches, and strategic press releases to public media networks.'
      : 'Distribusi berita resmi perkembangan perusahaan, peluncuran produk baru, dan pengumuman strategis ke jaringan media publik.';
  }

  // 2. Indiekraf Studio
  if (titleLower.includes('digital marketing') || titleLower.includes('pemasaran digital')) {
    return isEn
      ? 'Comprehensive digital marketing strategies to reach target audience and effectively grow product sales.'
      : 'Strategi pemasaran digital menyeluruh untuk menjangkau target audiens dan meningkatkan penjualan produk secara efektif.';
  }
  if (titleLower.includes('branding') || titleLower.includes('graphic')) {
    return isEn
      ? 'Professional visual identity and brand element design to build a strong, distinct brand image.'
      : 'Perancangan identitas visual dan elemen brand profesional untuk membangun citra bisnis yang kuat dan berkarakter.';
  }
  if (titleLower.includes('ui') || titleLower.includes('ux')) {
    return isEn
      ? 'Intuitive, aesthetic, and user-friendly interface and experience design for web and mobile applications.'
      : 'Desain antarmuka dan pengalaman pengguna yang intuitif, estetis, serta ramah pengguna untuk aplikasi dan web.';
  }
  if (titleLower.includes('web') && titleLower.includes('dev')) {
    return isEn
      ? 'Fast, responsive, and secure web development tailored to your business from company profiles to custom web apps.'
      : 'Pengembangan website cepat, responsif, dan aman sesuai kebutuhan bisnis dari company profile hingga web app khusus.';
  }
  if (titleLower.includes('app') && titleLower.includes('dev')) {
    return isEn
      ? 'Stable, high-performance iOS and Android mobile app development ready for store deployment.'
      : 'Pengembangan aplikasi mobile iOS dan Android yang stabil, performa tinggi, dan siap rilis di app store.';
  }

  // 3. Indiekraf Academy
  if (titleLower.includes('activation') || titleLower.includes('aktivasi')) {
    return isEn
      ? 'Organization of creative events, workshops, competitions, festivals, & regional/national exhibitions.'
      : 'Penyelenggaraan event kreatif, workshop, kompetisi, festival, & pameran berskala regional dan nasional.';
  }
  if (titleLower.includes('in house') || titleLower.includes('in-house')) {
    return isEn
      ? 'Customized corporate training and internal competency development programs aligned to business transformation.'
      : 'Program pelatihan dan pembinaan kompetensi internal perusahaan yang disesuaikan dengan kebutuhan transformasi bisnis.';
  }
  if (titleLower.includes('praktisi') || titleLower.includes('teaching') || titleLower.includes('mengajar')) {
    return isEn
      ? 'Guest lectures, mentoring sessions, and expert practitioner masterclasses directly for educational institutions.'
      : 'Sesi kuliah tamu, mentorship, dan kelas berbagi bersama praktisi ahli industri kreatif secara langsung ke institusi.';
  }
  if (titleLower.includes('tour')) {
    return isEn
      ? 'Educational tours directly to major creative hubs, agency studios, and digital research centers.'
      : 'Kunjungan edukatif terarah langsung ke sentra industri, studio agensi kreatif, dan digital hub penunjang riset.';
  }
  if (titleLower.includes('intern') || titleLower.includes('magang')) {
    return isEn
      ? 'Structured certified apprenticeship programs for students, academics, and vocational educators.'
      : 'Program magang industri intensif bersertifikat untuk siswa, mahasiswa, dan guru pembimbing vokasi.';
  }
  if (titleLower.includes('bootcamp') || titleLower.includes('mentorship')) {
    return isEn
      ? 'Intensive mentoring and skill acceleration bootcamps with experienced practitioners for workforce readiness.'
      : 'Pendampingan intensif dan kelas akselerasi keterampilan bersama praktisi berpengalaman untuk mencetak SDM siap kerja.';
  }
  if (titleLower.includes('bnsp') || titleLower.includes('sertifikasi')) {
    return isEn
      ? 'Professional competency preparation and official coordination for national BNSP certification.'
      : 'Pembekalan materi kompetensi profesi dan fasilitasi uji kompetensi bersertifikat nasional BNSP.';
  }

  // 4. Indiekraf Insight Center
  if (titleLower.includes('riset produk') || titleLower.includes('product') || titleLower.includes('digital research')) {
    return isEn
      ? 'Market segmentation research, user behavior analysis, business feasibility studies, & digital product blueprinting.'
      : 'Analisis segmentasi pasar mendalam, pemetaan riset pengguna sasaran, uji kelayakan bisnis, & blueprint produk digital.';
  }
  if (titleLower.includes('kebijakan') || titleLower.includes('policy')) {
    return isEn
      ? 'Academic policy writing, mapping industry impact assessments, and formulating research for government and institutions.'
      : 'Penyusunan naskah akademik kebijakan, pemetaan kajian dampak industri, dan perumusan riset berbasis data untuk pemerintah.';
  }
  if (titleLower.includes('komunitas') || titleLower.includes('community')) {
    return isEn
      ? 'Structural network studies, organizing local community collaborations, & formulating frameworks for ecosystem growth.'
      : 'Pemetaan jejaring struktural, pengorganisasian kolaborasi komunitas lokal, & perumusan framework pertumbuhan sektor.';
  }
  if (titleLower.includes('kota') || titleLower.includes('city')) {
    return isEn
      ? 'Roadmap development for local creative cities, analyzing local development potential, and regional certification assistance.'
      : 'Konsultasi roadmap kota kreatif daerah, analisis indeks pengembangan lokal, serta pendampingan proses sertifikasi wilayah.';
  }

  // Fallback default
  return isEn
    ? `Tailored ${cardTitle} solutions to support your creative & business growth.`
    : `Layanan ${cardTitle} profesional yang dirancang khusus untuk mendukung pertumbuhan bisnis dan ekosistem kreatif Anda.`;
};

export default function ServicesManager() {
  const { toast, confirmDialog } = useToast();
    const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
    
  const token = localStorage.getItem('cms_token');
  const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` };

  const [activeTab, setActiveTab] = useState<'hero' | 'services'>('hero');
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [uploadingLeftImg, setUploadingLeftImg] = useState(false);
  const [uploadingRightImg, setUploadingRightImg] = useState(false);
  const [isUploadingPillarImg, setIsUploadingPillarImg] = useState(false);
  const handleUploadPillarImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingPillarImg(true);
    const formData = new FormData();
    formData.append('image', file);
    const token = localStorage.getItem('cms_token');
    try {
      const res = await fetch('/api/upload', { 
        method: 'POST', 
        headers: { ...(token ? { 'Authorization': `Bearer ${token}` } : {}) },
        body: formData 
      });
      if (res.ok) {
        const data = await res.json();
        updatePillarField('image_url', data.url);
      }
    } catch (err) {
      console.error(err);
    }
    setIsUploadingPillarImg(false);
  };

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>, key: string, setUploading: (val: boolean) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('image', file);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('/api/upload', { 
        method: 'POST', 
        headers: { ...(token ? { 'Authorization': `Bearer ${token}` } : {}) },
        body: formData 
      });
      if (res.ok) {
        const data = await res.json();
        handleChangeSetting(key, data.url);
      }
    } catch (err) {}
    setUploading(false);
  };

  
const DEFAULT_PILLARS = [
  {
    id: 'media',
    title: 'Indiekraf Media',
    tagline_id: 'PUBLISHING UNTUK KREDIBILITAS BRAND',
    tagline_en: 'PUBLISHING FOR BRAND CREDIBILITY',
    icon: 'Newspaper',
    color: 'blue',
    description_id: 'Portal media ekonomi & industri kreatif terdepan di Indonesia dengan pembaca luas dan tertarget.',
    description_en: 'Leading creative economy & industry media portal in Indonesia with a wide and targeted readership.',
    cards: [
      {
        title: 'Iklan',
        title_en: 'Advertisement',
        description_id: 'Pemasangan banner strategis dan penempatan konten promosi di situs web utama Indiekraf untuk memaksimalkan eksposur brand Anda.',
        description_en: 'Strategic banner placement and promotional content positioning on the main Indiekraf website to maximize your brand exposure.'
      },
      {
        title: 'Penempatan Media',
        title_en: 'Media Placement',
        description_id: 'Publikasi artikel review, profil bisnis, dan press release terintegrasi di platform media Indiekraf untuk meningkatkan kredibilitas.',
        description_en: 'Publication of review articles, business profiles, and press releases integrated on Indiekraf media platforms to boost credibility.'
      },
      {
        title: 'Siaran Pers',
        title_en: 'Press Release',
        description_id: 'Distribusi berita resmi perkembangan perusahaan, peluncuran produk baru, dan pengumuman strategis ke jaringan media publik.',
        description_en: 'Distribution of official company updates, new product launches, and strategic press releases to public media networks.'
      }
    ]
  },
  {
    id: 'studio',
    title: 'Indiekraf Studio',
    tagline_id: 'CREATIVE AGENCY BERBASIS PROYEK',
    tagline_en: 'PROJECT-BASED CREATIVE AGENCY',
    icon: 'Layers',
    color: 'purple',
    description_id: 'Solusi kreatif menyeluruh berorientasi hasil yang dirancang untuk mengawal perjalanan transformasi digital bisnis Anda.',
    description_en: 'Full creative result-oriented solutions designed to guide your business digital transformation journey.',
    cards: [
      {
        title: 'Digital Marketing',
        title_en: 'Digital Marketing',
        description_id: 'Strategi pemasaran digital menyeluruh untuk menjangkau target audiens dan meningkatkan penjualan produk secara efektif.',
        description_en: 'Comprehensive digital marketing strategies to reach target audience and effectively grow product sales.'
      },
      {
        title: 'Branding & Graphic Design',
        title_en: 'Branding & Graphic Design',
        description_id: 'Perancangan identitas visual dan elemen brand profesional untuk membangun citra bisnis yang kuat dan berkarakter.',
        description_en: 'Professional visual identity and brand element design to build a strong, distinct brand image.'
      },
      {
        title: 'UI/UX Design',
        title_en: 'UI/UX Design',
        description_id: 'Desain antarmuka dan pengalaman pengguna yang intuitif, estetis, serta ramah pengguna untuk aplikasi dan web.',
        description_en: 'Intuitive, aesthetic, and user-friendly interface and experience design for web and mobile applications.'
      },
      {
        title: 'Web Development',
        title_en: 'Web Development',
        description_id: 'Pengembangan website cepat, responsif, dan aman sesuai kebutuhan bisnis dari company profile hingga web app khusus.',
        description_en: 'Fast, responsive, and secure web development tailored to your business from company profiles to custom web apps.'
      },
      {
        title: 'Apps Development',
        title_en: 'Apps Development',
        description_id: 'Pengembangan aplikasi mobile iOS dan Android yang stabil, performa tinggi, dan siap rilis di app store.',
        description_en: 'Stable, high-performance iOS and Android mobile app development ready for store deployment.'
      }
    ]
  },
  {
    id: 'academy',
    title: 'Indiekraf Academy',
    tagline_id: 'AKADEMI KREATIF UNTUK SDM UNGGUL',
    tagline_en: 'CREATIVE ACADEMY FOR EXCELLENT TALENT',
    icon: 'GraduationCap',
    color: 'green',
    description_id: 'Laboratorium akademik nonformal untuk mencetak talenta unggul industri kreatif Indonesia melalui kurikulum adaptif.',
    description_en: 'Nonformal academic laboratory designed to foster outstanding creative industry talents in Indonesia.',
    cards: [
      {
        title: 'Program Activation',
        title_en: 'Program Activation',
        description_id: 'Penyelenggaraan event kreatif, workshop, kompetisi, festival, & pameran berskala regional dan nasional.',
        description_en: 'Organization of creative events, workshops, competitions, festivals, & regional/national exhibitions.'
      },
      {
        title: 'In House Training',
        title_en: 'In House Training',
        description_id: 'Program pelatihan dan pembinaan kompetensi internal perusahaan yang disesuaikan dengan kebutuhan transformasi bisnis.',
        description_en: 'Customized corporate training and internal competency development programs aligned to business transformation.'
      },
      {
        title: 'Praktisi Mengajar',
        title_en: 'Practitioner Teaching',
        description_id: 'Sesi kuliah tamu, mentorship, dan kelas berbagi bersama praktisi ahli industri kreatif secara langsung ke institusi.',
        description_en: 'Guest lectures, mentoring sessions, and expert practitioner masterclasses directly for educational institutions.'
      },
      {
        title: 'Creative Tour',
        title_en: 'Creative Tour',
        description_id: 'Kunjungan edukatif terarah langsung ke sentra industri, studio agensi kreatif, dan digital hub penunjang riset.',
        description_en: 'Educational tours directly to major creative hubs, agency studios, and digital research centers.'
      },
      {
        title: 'Internship Program',
        title_en: 'Internship Program',
        description_id: 'Program magang industri intensif bersertifikat untuk siswa, mahasiswa, dan guru pembimbing vokasi.',
        description_en: 'Structured certified apprenticeship programs for students, academics, and vocational educators.'
      },
      {
        title: 'Sertifikasi BNSP',
        title_en: 'BNSP Certification',
        description_id: 'Pembekalan materi kompetensi profesi dan fasilitasi uji kompetensi bersertifikat nasional BNSP.',
        description_en: 'Professional competency preparation and official coordination for national BNSP certification.'
      }
    ]
  },
  {
    id: 'insight',
    title: 'Indiekraf Insight Center',
    tagline_id: 'RISET INDUSTRI KREATIF BERBASIS DATA',
    tagline_en: 'DATA-DRIVEN CREATIVE INDUSTRY RESEARCH',
    icon: 'BarChart2',
    color: 'orange',
    description_id: 'Pusat riset strategis penyedia data primer komprehensif ekonomi kreatif dan pariwisata guna penyusunan strategi bisnis dan kebijakan publik.',
    description_en: 'A strategic market intelligence center providing primary creative sector insights, enabling accurate digital transformation strategies and policy formations.',
    cards: [
      {
        title: 'Riset Produk & Digital',
        title_en: 'Product & Digital Research',
        description_id: 'Analisis segmentasi pasar mendalam, pemetaan riset pengguna sasaran, uji kelayakan bisnis, & blueprint produk digital.',
        description_en: 'Market segmentation research, user behavior analysis, business feasibility studies, & digital product blueprinting.'
      },
      {
        title: 'Kebijakan Publik',
        title_en: 'Public Policy',
        description_id: 'Penyusunan naskah akademik kebijakan, pemetaan kajian dampak industri, dan perumusan riset berbasis data untuk pemerintah.',
        description_en: 'Academic policy writing, mapping industry impact assessments, and formulating research for government and institutions.'
      },
      {
        title: 'Pengembangan Komunitas',
        title_en: 'Community Development',
        description_id: 'Pemetaan jejaring struktural, pengorganisasian kolaborasi komunitas lokal, & perumusan framework pertumbuhan sektor.',
        description_en: 'Structural network studies, organizing local community collaborations, & formulating frameworks for ecosystem growth.'
      },
      {
        title: 'Kota Kreatif',
        title_en: 'Creative City',
        description_id: 'Konsultasi roadmap kota kreatif daerah, analisis indeks pengembangan lokal, serta pendampingan proses sertifikasi wilayah.',
        description_en: 'Roadmap development for local creative cities, analyzing local development potential, and regional certification assistance.'
      }
    ]
  }
];

  // Pillar Modal CRUD
  const [isPillarModalOpen, setIsPillarModalOpen] = useState(false);
  const [editingPillarIndex, setEditingPillarIndex] = useState<number | null>(null);
  const [formPillar, setFormPillar] = useState<any>({});

  const getDynamicPillars = () => {
    if (settings['services_pillars_list']) {
      try {
        const parsed = JSON.parse(settings['services_pillars_list']);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {}
    }
    return DEFAULT_PILLARS;
  };

  const handleOpenPillarModal = (idx?: number) => {
    const pillars = getDynamicPillars();
    if (idx !== undefined) {
      setEditingPillarIndex(idx);
      setFormPillar(JSON.parse(JSON.stringify(pillars[idx])));
    } else {
      setEditingPillarIndex(null);
      setFormPillar({
        id: '', title: '', tagline_id: '', tagline_en: '', icon: 'Layers', color: 'blue',
        description_id: '', description_en: '', link: 'www.indiekraf.com', cards: [], image_url: '',
        img_tag_id: '', img_tag_en: '', img_desc_id: '', img_desc_en: ''
      });
    }
    setIsPillarModalOpen(true);
  };

  const handleSavePillar = (e: React.FormEvent) => {
    e.preventDefault();
    const pillars = getDynamicPillars();
    
    const pillarToSave = { ...formPillar };
    if (!pillarToSave.id && pillarToSave.title) {
      pillarToSave.id = pillarToSave.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    }

    if (editingPillarIndex !== null) {
      pillars[editingPillarIndex] = pillarToSave;
    } else {
      pillars.push(pillarToSave);
    }
    handleChangeSetting('services_pillars_list', JSON.stringify(pillars));
    setIsPillarModalOpen(false);
  };

  const handleResetDefaultPillars = () => {
    confirmDialog({
      title: 'Muat Default Pilar & Sub-Cards',
      message: 'Apakah Anda yakin ingin memuat ulang 4 pilar standar (Indiekraf Media, Studio, Academy, Insight Center) beserta seluruh sub-cards & deskripsinya?',
      confirmText: 'Ya, Muat Default',
      onConfirm: () => {
        handleChangeSetting('services_pillars_list', JSON.stringify(DEFAULT_PILLARS));
        toast.success('Default 4 pilar & sub-cards berhasil dimuat! Klik Simpan Perubahan untuk mengaktifkan.');
      }
    });
  };

  const handleDeletePillar = (idx: number) => {
    confirmDialog({
      title: 'Hapus Pilar Layanan',
      message: 'Apakah Anda yakin ingin menghapus pilar layanan ini?',
      confirmText: 'Ya, Hapus',
      onConfirm: () => {
        const pillars = getDynamicPillars();
        pillars.splice(idx, 1);
        handleChangeSetting('services_pillars_list', JSON.stringify(pillars));
        toast.success('Pilar layanan berhasil dihapus!');
      }
    });
  };

  const updatePillarField = (field: string, val: any) => {
    setFormPillar((p: any) => ({ ...p, [field]: val }));
  };

  const addCardToPillar = () => {
    setFormPillar((p: any) => {
      const cards = p.cards || [];
      return { ...p, cards: [...cards, { title: '', title_en: '', icon: 'Layers', description_id: '', description_en: '', list: [] }] };
    });
  };

  const updateCardInPillar = (cIdx: number, field: string, val: any) => {
    setFormPillar((p: any) => {
      const cards = [...(p.cards || [])];
      cards[cIdx] = { ...cards[cIdx], [field]: val };
      return { ...p, cards };
    });
  };

  const removeCardFromPillar = (cIdx: number) => {
    setFormPillar((p: any) => {
      const cards = p.cards.filter((_: any, i: number) => i !== cIdx);
      return { ...p, cards };
    });
  };

  // Hero Buttons CRUD
  const [isBtnModalOpen, setIsBtnModalOpen] = useState(false);
  const [editingBtnIndex, setEditingBtnIndex] = useState<number | null>(null);
  const [formBtnTitle, setFormBtnTitle] = useState('');
  const [formBtnIcon, setFormBtnIcon] = useState('Newspaper');
  const [formBtnColor, setFormBtnColor] = useState('purple');
  const [formBtnTarget, setFormBtnTarget] = useState('media');

  const getDynamicButtons = () => {
    const defaults = [
      { title: "Indiekraf Media", icon: "Newspaper", color: "purple", target: "media" },
      { title: "Indiekraf Studio", icon: "Layers", color: "blue", target: "studio" },
      { title: "Indiekraf Academy", icon: "GraduationCap", color: "orange", target: "academy" },
      { title: "Indiekraf Insight Center", icon: "BarChart2", color: "emerald", target: "insight" }
    ];
    if (settings['services_hero_buttons']) {
      try {
        const parsed = JSON.parse(settings['services_hero_buttons']);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {}
    }
    return defaults;
  };

  const handleOpenBtnModal = (idx?: number) => {
    const btns = getDynamicButtons();
    if (idx !== undefined) {
      setEditingBtnIndex(idx);
      setFormBtnTitle(btns[idx].title);
      setFormBtnIcon(btns[idx].icon);
      setFormBtnColor(btns[idx].color);
      setFormBtnTarget(btns[idx].target);
    } else {
      setEditingBtnIndex(null);
      setFormBtnTitle('');
      setFormBtnIcon('Newspaper');
      setFormBtnColor('purple');
      setFormBtnTarget('media');
    }
    setIsBtnModalOpen(true);
  };

  const handleSaveBtn = (e: React.FormEvent) => {
    e.preventDefault();
    const btns = getDynamicButtons();
    const newBtn = { title: formBtnTitle, icon: formBtnIcon, color: formBtnColor, target: formBtnTarget };
    if (editingBtnIndex !== null) {
      btns[editingBtnIndex] = newBtn;
    } else {
      btns.push(newBtn);
    }
    handleChangeSetting('services_hero_buttons', JSON.stringify(btns));
    setIsBtnModalOpen(false);
  };

  const handleDeleteBtn = (idx: number) => {
    confirmDialog({
      title: 'Hapus Tombol Hero',
      message: 'Apakah Anda yakin ingin menghapus button ini?',
      confirmText: 'Ya, Hapus',
      onConfirm: () => {
        const btns = getDynamicButtons();
        btns.splice(idx, 1);
        handleChangeSetting('services_hero_buttons', JSON.stringify(btns));
        toast.success('Tombol berhasil dihapus!');
      }
    });
  };

  const fetchSettings = async () => {
    setIsLoading(true);
    try {
      const resSettings = await fetch('/api/settings', { headers });
      const settingsData = await resSettings.json();
      setSettings(settingsData);
    } catch {}
    setIsLoading(false);
  };

  useEffect(() => { fetchSettings(); }, []);

  const handleChangeSetting = (key: string, val: string) => {
    setSettings(prev => ({ ...prev, [key]: val }));
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingSettings(true);
    setMessage(null);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers,
        body: JSON.stringify(settings)
      });
      if (!res.ok) throw new Error('Failed to save');
      setMessage({ type: 'success', text: 'Pengaturan Header Layanan berhasil disimpan!' });
      toast.success('Pengaturan Header Layanan berhasil disimpan!');
    } catch (err) {
      setMessage({ type: 'error', text: 'Gagal menyimpan pengaturan' });
      toast.error('Gagal menyimpan pengaturan.');
    }
    setIsSavingSettings(false);
  };

  
  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-24">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-black text-[#0A2472] tracking-tight">Manajemen Layanan</h1>
        <p className="text-sm text-slate-500 font-medium mt-1">Atur konten header dan daftar pilar layanan utama</p>
      </div>

      {message && (
        <div className={`p-4 rounded-xl border flex items-center justify-between animate-in fade-in zoom-in duration-200 ${
          message.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'
        }`}>
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold">{message.text}</span>
          </div>
          <button onClick={() => setMessage(null)} className="p-1 hover:bg-black/5 rounded-lg transition-colors"><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setActiveTab('hero')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'hero'
              ? 'bg-[#0A2472] text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
          }`}
        >
          <LayoutTemplate className="w-4 h-4 text-indigo-400" />
          1. Header Halaman Layanan
        </button>
        <button
          onClick={() => setActiveTab('services')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'services'
              ? 'bg-[#0A2472] text-white shadow-md'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
          }`}
        >
          <Layers className="w-4 h-4 text-indigo-400" />
          2. Daftar Pilar Layanan
        </button>
      </div>

      {/* Tab 1: Hero Header */}
      {activeTab === 'hero' && (
        <form onSubmit={handleSaveSettings} className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
            <div className="flex items-center gap-2 text-[#0A2472] font-black text-lg border-b border-slate-100 pb-3">
              <LayoutTemplate className="w-5 h-5 text-indigo-600" />
              <h2>1. Hero Banner Halaman Layanan</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Badge/Tag (Bahasa Indonesia)</label>
                  <input
                    type="text"
                    value={settings['services_hero_badge_id'] ?? 'INDIEKRAF MEDIA & KREATIF | LAYANAN'}
                    onChange={e => handleChangeSetting('services_hero_badge_id', e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Badge/Tag (English)</label>
                  <input
                    type="text"
                    value={settings['services_hero_badge_en'] ?? 'INDIEKRAF MEDIA & CREATIVE | SERVICES'}
                    onChange={e => handleChangeSetting('services_hero_badge_en', e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Judul Utama (Bahasa Indonesia)</label>
                <input
                  type="text"
                  value={settings['services_hero_title_id'] ?? 'Layanan Terbaik untuk'}
                  onChange={e => handleChangeSetting('services_hero_title_id', e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Judul Utama (English)</label>
                <input
                  type="text"
                  value={settings['services_hero_title_en'] ?? 'The Best Services for'}
                  onChange={e => handleChangeSetting('services_hero_title_en', e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Sorotan Judul (Bahasa Indonesia)</label>
                <input
                  type="text"
                  value={settings['services_hero_titleHighlight_id'] ?? 'Pertumbuhan Bisnis Anda'}
                  onChange={e => handleChangeSetting('services_hero_titleHighlight_id', e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Sorotan Judul (English)</label>
                <input
                  type="text"
                  value={settings['services_hero_titleHighlight_en'] ?? 'Your Business Growth'}
                  onChange={e => handleChangeSetting('services_hero_titleHighlight_en', e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Deskripsi Hero (Bahasa Indonesia)</label>
                  <textarea
                    rows={3}
                    value={settings['services_hero_subtitle_id'] ?? 'Kami mengintegrasikan riset data, pengembangan SDM unggul, agensi kreatif modern, dan penerbitan media tepercaya untuk menghadirkan solusi transformasi bisnis yang berkelanjutan.'}
                    onChange={e => handleChangeSetting('services_hero_subtitle_id', e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Deskripsi Hero (English)</label>
                  <textarea
                    rows={3}
                    value={settings['services_hero_subtitle_en'] ?? 'We integrate data research, outstanding talent development, modern creative agency, and trusted media publishing to deliver sustainable business transformation solutions.'}
                    onChange={e => handleChangeSetting('services_hero_subtitle_en', e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>
          </div>
          {/* Hero Images Section */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 text-[#0A2472] font-black text-lg">
                <ImageIcon className="w-5 h-5 text-indigo-600" />
                <h2>Gambar Hero Halaman Layanan</h2>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Gambar Kiri (Roket) */}
              <div className="space-y-4">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Gambar Kiri (Roket dsb)</label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center min-h-[160px] relative overflow-hidden group hover:border-indigo-400 hover:bg-indigo-50/50 transition-colors">
                  {settings['services_hero_image_left'] ? (
                    <img src={settings['services_hero_image_left']} alt="Kiri Preview" className="absolute inset-0 w-full h-full object-contain p-2" />
                  ) : (
                    <ImageIcon className="w-8 h-8 text-slate-300 mb-2" />
                  )}
                  <div className="relative z-10 flex flex-col items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 p-3 rounded-lg shadow-sm">
                    <label className="cursor-pointer flex items-center justify-center px-4 py-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-bold text-xs rounded-lg transition-colors">
                      {uploadingLeftImg ? 'Mengupload...' : 'Upload Gambar'}
                      <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'services_hero_image_left', setUploadingLeftImg)} disabled={uploadingLeftImg} className="hidden" />
                    </label>
                    {settings['services_hero_image_left'] && (
                      <button type="button" onClick={() => handleChangeSetting('services_hero_image_left', '')} className="text-[10px] text-red-500 hover:text-red-600 font-bold">Hapus Gambar</button>
                    )}
                  </div>
                </div>
              </div>

              {/* Gambar Kanan (Laptop) */}
              <div className="space-y-4">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Gambar Kanan (Laptop dsb)</label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center min-h-[160px] relative overflow-hidden group hover:border-indigo-400 hover:bg-indigo-50/50 transition-colors">
                  {settings['services_hero_image_right'] ? (
                    <img src={settings['services_hero_image_right']} alt="Kanan Preview" className="absolute inset-0 w-full h-full object-contain p-2" />
                  ) : (
                    <ImageIcon className="w-8 h-8 text-slate-300 mb-2" />
                  )}
                  <div className="relative z-10 flex flex-col items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 p-3 rounded-lg shadow-sm">
                    <label className="cursor-pointer flex items-center justify-center px-4 py-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-bold text-xs rounded-lg transition-colors">
                      {uploadingRightImg ? 'Mengupload...' : 'Upload Gambar'}
                      <input type="file" accept="image/*" onChange={(e) => handleUploadImage(e, 'services_hero_image_right', setUploadingRightImg)} disabled={uploadingRightImg} className="hidden" />
                    </label>
                    {settings['services_hero_image_right'] && (
                      <button type="button" onClick={() => handleChangeSetting('services_hero_image_right', '')} className="text-[10px] text-red-500 hover:text-red-600 font-bold">Hapus Gambar</button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Button List Section */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 text-[#0A2472] font-black text-lg">
                <LayoutTemplate className="w-5 h-5 text-indigo-600" />
                <h2>2. Navigasi Button (Bawah Hero)</h2>
              </div>
              <button
                type="button"
                onClick={() => handleOpenBtnModal()}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-bold text-xs rounded-xl transition-all"
              >
                <Plus className="w-4 h-4" />
                Tambah Button
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {getDynamicButtons().map((btn: any, i: number) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-slate-200 bg-slate-50 relative group">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-${btn.color}-100 text-${btn.color}-600`}>
                      <span className="text-xs font-bold">{btn.icon.substring(0, 1)}</span>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">{btn.title}</h4>
                      <p className="text-[10px] text-slate-500">Target: {btn.target}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button type="button" onClick={() => handleOpenBtnModal(i)} className="p-1.5 bg-white shadow-sm border border-slate-200 rounded-md hover:text-blue-600">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button type="button" onClick={() => handleDeleteBtn(i)} className="p-1.5 bg-white shadow-sm border border-slate-200 rounded-md hover:text-red-600">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSavingSettings}
              className="flex items-center gap-2 px-8 py-3 bg-[#0A2472] hover:bg-blue-900 text-white rounded-xl font-bold shadow-lg transition-all disabled:opacity-50"
            >
              <Save className="w-5 h-5" />
              {isSavingSettings ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      )}

            {/* Tab 2: Pilar Layanan */}
      {activeTab === 'services' && (
        <form onSubmit={handleSaveSettings} className="space-y-6 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200/60">
            <div>
              <span className="text-sm font-bold text-[#0A2472]">Daftar Pilar Layanan Utama</span>
              <p className="text-xs text-slate-500 mt-0.5">Pilar layanan aktif yang ditampilkan langsung di Beranda & Halaman Layanan.</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleResetDefaultPillars}
                className="flex items-center justify-center gap-1.5 px-3.5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold rounded-xl transition-all active:scale-95 cursor-pointer"
              >
                Muat Default 4 Pilar Lengkap
              </button>
              <button
                type="button"
                onClick={() => handleOpenPillarModal()}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-[#0A2472] text-white text-xs font-bold rounded-xl hover:bg-[#071d5a] transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Tambah Pilar
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {getDynamicPillars().map((p: any, idx: number) => (
              <div key={idx} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-${p.color}-100 text-${p.color}-600`}>
                       <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-[#0A2472] text-sm">{p.title}</h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">{p.tagline_id} | {p.tagline_en}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <button type="button" onClick={() => handleOpenPillarModal(idx)} className="p-2 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button type="button" onClick={() => handleDeletePillar(idx)} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="text-xs text-slate-500 mt-2">
                  <span className="font-bold">{(p.cards || []).length} Sub-Cards</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={isSavingSettings}
              className="flex items-center gap-2 px-8 py-3 bg-[#0A2472] hover:bg-blue-900 text-white rounded-xl font-bold shadow-lg transition-all disabled:opacity-50"
            >
              <Save className="w-5 h-5" />
              {isSavingSettings ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      )}

      {/* Pillar Modal */}
      {isPillarModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl my-8">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="font-extrabold text-[#0A2472]">{editingPillarIndex !== null ? 'Edit Pilar Layanan' : 'Tambah Pilar Layanan'}</h2>
              <button onClick={() => setIsPillarModalOpen(false)} className="p-2 rounded-lg hover:bg-slate-100"><X className="w-4 h-4 text-slate-500" /></button>
            </div>
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Judul Pilar</label>
                  <input value={formPillar.title || ''} onChange={e => updatePillarField('title', e.target.value)} className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-blue-100" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Warna Tema</label>
                  <select value={formPillar.color || 'blue'} onChange={e => updatePillarField('color', e.target.value)} className="w-full px-3 py-2 border rounded-xl text-sm">
                    {COLOR_THEMES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Gambar Banner / Ilustrasi Layanan (Kiri/Desktop)</label>
                  <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                    <div className="w-24 h-16 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0 relative">
                      <img
                        src={formPillar.image_url || '/gambar.jpg'}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        onError={e => {
                          (e.target as HTMLImageElement).src = '/gambar.jpg';
                        }}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 flex-1">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleUploadPillarImage}
                        disabled={isUploadingPillarImg}
                        className="text-xs text-slate-500 cursor-pointer"
                      />
                      <p className="text-[10px] text-slate-400">Rekomendasi ukuran aspek rasio gambar landscape, maksimal 5MB.</p>
                    </div>
                    {formPillar.image_url && (
                      <button
                        type="button"
                        onClick={() => updatePillarField('image_url', '')}
                        className="px-3 py-1.5 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 font-bold rounded-lg transition-colors cursor-pointer"
                      >
                        Hapus Gambar
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Label Tag Gambar (Bahasa Indonesia)</label>
                  <input
                    value={formPillar.img_tag_id || ''}
                    onChange={e => updatePillarField('img_tag_id', e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-blue-100"
                    placeholder="Contoh: RISET INDUSTRI KREATIF BERBASIS DATA"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Label Tag Gambar (English)</label>
                  <input
                    value={formPillar.img_tag_en || ''}
                    onChange={e => updatePillarField('img_tag_en', e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-blue-100"
                    placeholder="Contoh: DATA-DRIVEN CREATIVE INDUSTRY RESEARCH"
                  />
                </div>
              </div>



              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Deskripsi (ID)</label>
                  <textarea rows={3} value={formPillar.description_id || ''} onChange={e => updatePillarField('description_id', e.target.value)} className="w-full px-3 py-2 border rounded-xl text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Deskripsi (EN)</label>
                  <textarea rows={3} value={formPillar.description_en || ''} onChange={e => updatePillarField('description_en', e.target.value)} className="w-full px-3 py-2 border rounded-xl text-sm" />
                </div>
              </div>

              {/* Cards CRUD */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <label className="block text-xs font-bold text-[#0A2472] uppercase tracking-widest">Sub-Cards Layanan</label>
                  <button type="button" onClick={addCardToPillar} className="flex items-center gap-1 text-[10px] font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100">
                    <Plus className="w-3 h-3" /> Tambah Card
                  </button>
                </div>
                <div className="space-y-4">
                  {(formPillar.cards || []).map((card: any, cIdx: number) => (
                    <div key={cIdx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 relative">
                      <button type="button" onClick={() => removeCardFromPillar(cIdx)} className="absolute top-3 right-3 text-slate-400 hover:text-red-500"><X className="w-4 h-4" /></button>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 pr-6">
                        <div>
                          <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Judul Card (ID)</label>
                          <input value={card.title || ''} onChange={e => updateCardInPillar(cIdx, 'title', e.target.value)} className="w-full px-2 py-1.5 border rounded-lg text-xs" />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Judul Card (EN)</label>
                          <input value={card.title_en || ''} onChange={e => updateCardInPillar(cIdx, 'title_en', e.target.value)} className="w-full px-2 py-1.5 border rounded-lg text-xs" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Deskripsi Card (ID)</label>
                          <textarea
                            rows={2}
                            value={card.description_id !== undefined && card.description_id !== '' 
                              ? card.description_id 
                              : (card.description && card.description !== '' 
                                ? card.description 
                                : resolveCardDescription(card.title_id || card.title || '', false))}
                            onChange={e => {
                              updateCardInPillar(cIdx, 'description_id', e.target.value);
                              updateCardInPillar(cIdx, 'description', e.target.value);
                            }}
                            className="w-full px-2.5 py-2 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-100 bg-white"
                            placeholder="Deskripsi ringkas yang sesuai dengan judul card..."
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Deskripsi Card (EN)</label>
                          <textarea
                            rows={2}
                            value={card.description_en !== undefined && card.description_en !== '' 
                              ? card.description_en 
                              : (card.description && card.description !== '' 
                                ? card.description 
                                : resolveCardDescription(card.title_en || card.title || '', true))}
                            onChange={e => updateCardInPillar(cIdx, 'description_en', e.target.value)}
                            className="w-full px-2.5 py-2 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-100 bg-white"
                            placeholder="Short description matching the card title in English..."
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
            <div className="p-6 border-t border-slate-100 flex justify-end gap-3">
              <button type="button" onClick={() => setIsPillarModalOpen(false)} className="px-5 py-2.5 text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors">Batal</button>
              <button type="button" onClick={handleSavePillar} className="px-5 py-2.5 text-sm font-bold text-white bg-[#0A2472] hover:bg-blue-900 rounded-xl transition-colors flex items-center gap-2">
                <Save className="w-4 h-4" /> Terapkan (Jangan Lupa Simpan!)
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

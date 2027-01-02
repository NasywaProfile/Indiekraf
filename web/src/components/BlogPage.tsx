import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  ArrowRight,
  Send,
  ChevronRight,
  Clock,
  User,
  Sparkles,
  MessageSquare
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Modal from './Modal';
import SiteLink from './SiteLink';
import PageHeader from './PageHeader';

interface BlogPageProps {
  articleId: string | null;
  onOpenArticle: (post: BlogPost) => void;
  onBackToList: () => void;
  onBackToHome: () => void;
  onScrollToContact: () => void;
}

interface BlogPost {
  id: string;
  category: string;
  category_en?: string;
  title: string;
  description: string;
  author: string;
  read_more_id?: string;
  read_more_en?: string;
  read_more_link?: string;
  image: string;
  content?: string;
  path?: string;
}

interface PostCardProps {
  key?: React.Key;
  post: BlogPost;
  variant: 'featured' | 'side' | 'grid';
  className?: string;
  isEn: boolean;
  readMore: string;
  onOpen: (post: BlogPost) => void;
}

// Satu kartu untuk semua artikel: gambar penuh di tepi kartu, isi di bawah atau di sampingnya.
function PostCard({ post, variant, className = '', isEn, readMore, onOpen }: PostCardProps) {
  const imageSize = { featured: 'aspect-[16/10]', side: 'h-44 sm:h-auto sm:w-44 lg:w-48', grid: 'aspect-video' }[variant];
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className={`site-card group relative flex overflow-hidden ${variant === 'side' ? 'flex-col sm:flex-row' : 'flex-col'} ${className}`}
    >
      <div className={`relative shrink-0 overflow-hidden bg-[#0A2472] ${imageSize}`}>
        {post.image ? (
          <img
            loading="lazy"
            decoding="async"
            src={post.image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            referrerPolicy="no-referrer"
          />
        ) : (
          <Sparkles className="absolute inset-0 m-auto w-10 h-10 text-white/20" />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-6">
        <p className="text-xs font-semibold text-blue-600">{isEn ? (post.category_en || post.category) : post.category}</p>
        <h2 className={`mt-1.5 text-[#0A2472] text-balance ${variant === 'featured' ? 'text-section font-extrabold tracking-tight' : 'text-sub font-bold'}`}>
          {post.title}
        </h2>
        <p className="mt-2 mb-4 text-sm leading-relaxed text-slate-600 line-clamp-3">{post.description}</p>
        <SiteLink
          href={post.path ?? '/blog'}
          aria-label={post.title}
          onNavigate={() => onOpen(post)}
          className="mt-auto inline-flex items-center gap-1.5 self-start text-sm font-bold text-[#0A2472] transition-colors group-hover:text-blue-600 after:absolute after:inset-0"
        >
          <span>{(isEn ? post.read_more_en : post.read_more_id) || readMore}</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </SiteLink>
      </div>
    </motion.article>
  );
}

export default function BlogPage({ articleId, onOpenArticle, onBackToList, onBackToHome, onScrollToContact }: BlogPageProps) {
  const { language, settings } = useLanguage();
  const [email, setEmail] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Press Release Form States
  const [isPressModalOpen, setIsPressModalOpen] = useState(false);
  const [pressTitle, setPressTitle] = useState('');
  const [pressSubtitle, setPressSubtitle] = useState('');
  const [pressArticle, setPressArticle] = useState('');
  const [pressImage, setPressImage] = useState<File | null>(null);
  const [pressImagePreview, setPressImagePreview] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEn = (language || '').toLowerCase().startsWith('en');

  const [posts, setPosts] = useState<BlogPost[]>([
    {
      id: '1',
      category: 'DIGITAL MARKETING',
      category_en: 'DIGITAL MARKETING',
      title: isEn ? '2025 Digital Marketing Trends You Must Know' : 'Tren Digital Marketing 2025 yang Wajib Diketahui',
      description: isEn ? 'Learn the latest digital marketing strategies to help your business grow in the digital era.' : 'Pelajari strategi digital marketing terkini yang dapat membantu bisnis Anda tumbuh di era digital.',
      author: isEn ? 'Indiekraf Team' : 'Tim Indiekraf',
      read_more_id: 'Selengkapnya',
      read_more_en: 'Read More',
      read_more_link: 'https://indiekraf.com',
      image: '/gambar.jpg'
    },
    {
      id: '2',
      category: 'BRANDING',
      category_en: 'BRANDING',
      title: isEn ? 'Complete Guide to Building a Strong Brand Identity' : 'Panduan Lengkap Membangun Brand Identity yang Kuat',
      description: isEn ? 'Practical steps to create a memorable brand identity.' : 'Langkah-langkah praktis untuk menciptakan identitas brand yang memorable.',
      author: isEn ? 'Indiekraf Team' : 'Tim Indiekraf',
      read_more_id: 'Baca',
      read_more_en: 'Read',
      read_more_link: 'https://indiekraf.com',
      image: '/gambar.jpg'
    },
    {
      id: '3',
      category: 'UI/UX DESIGN',
      category_en: 'UI/UX DESIGN',
      title: isEn ? 'UI/UX Design: Basic Principles for Beginners' : 'UI/UX Design: Prinsip Dasar untuk Pemula',
      description: isEn ? 'Understanding fundamental UI/UX design to create optimal user experiences.' : 'Memahami fundamental UI/UX design untuk menciptakan pengalaman pengguna optimal.',
      author: isEn ? 'Indiekraf Team' : 'Tim Indiekraf',
      read_more_id: 'Baca Artikel',
      read_more_en: 'Read Article',
      read_more_link: 'https://indiekraf.com',
      image: '/gambar.jpg'
    },
    {
      id: '4',
      category: 'WEB DEVELOPMENT',
      category_en: 'WEB DEVELOPMENT',
      title: isEn ? 'How to Optimize Your Website for SEO' : 'Cara Mengoptimalkan Website untuk SEO',
      description: isEn ? 'Tips and tricks to improve your website ranking on Google search engine.' : 'Tips dan trik meningkatkan peringkat website Anda di mesin pencari Google.',
      author: isEn ? 'Indiekraf Team' : 'Tim Indiekraf',
      read_more_id: 'Kunjungi',
      read_more_en: 'Visit',
      read_more_link: 'https://indiekraf.com',
      image: '/gambar.jpg'
    },
    {
      id: '5',
      category: 'SOCIAL MEDIA',
      category_en: 'SOCIAL MEDIA',
      title: isEn ? 'Social Media Marketing: Effective Content Strategy' : 'Social Media Marketing: Strategi Konten yang Efektif',
      description: isEn ? 'Guide to creating engaging social media content and increasing awareness.' : 'Panduan membuat konten social media yang engaging dan meningkatkan awareness.',
      author: isEn ? 'Indiekraf Team' : 'Tim Indiekraf',
      read_more_id: 'Detail',
      read_more_en: 'Details',
      read_more_link: 'https://indiekraf.com',
      image: '/gambar.jpg'
    },
    {
      id: '6',
      category: 'BUSINESS INSIGHT',
      category_en: 'BUSINESS INSIGHT',
      title: isEn ? 'The Importance of Market Research in Product Development' : 'Pentingnya Riset Pasar dalam Pengembangan Produk',
      description: isEn ? 'Why market research is key to success when launching new products.' : 'Mengapa riset pasar menjadi kunci kesuksesan dalam meluncurkan produk baru.',
      author: isEn ? 'Indiekraf Team' : 'Tim Indiekraf',
      read_more_id: 'Lihat',
      read_more_en: 'View',
      read_more_link: 'https://indiekraf.com',
      image: '/gambar.jpg'
    }
  ]);

  React.useEffect(() => {
    fetch('/api/blog')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const mappedPosts = data.map((item: any) => ({
            id: item.id.toString(),
            category: isEn ? (item.category_en || item.category || 'CATEGORY') : (item.category || 'CATEGORY'),
            category_en: item.category_en || item.category || 'CATEGORY',
            title: isEn ? (item.title_en || item.title) : (item.title || item.title_en),
            description: isEn ? (item.description_en || item.description) : (item.description || item.description_en),
            author: isEn ? (item.author_en || item.author || 'Indiekraf Team') : (item.author || 'Tim Indiekraf'),
            read_more_id: item.read_more_id || item.read_more || 'Baca',
            read_more_en: item.read_more_en || 'Read',
            read_more_link: '#',
            image: item.image_url || '/gambar.jpg',
            path: item.path,
            content: isEn ? (item.content_en || item.content || '') : (item.content || item.content_en || '')
          }));
          setPosts(mappedPosts);
        }
      })
      .catch(() => { })
      .finally(() => setIsLoaded(true));
  }, [language, isEn]);

  const selectedPost = articleId && isLoaded ? posts.find(post => post.id === articleId && post.path) ?? null : null;

  // Topik di hero diambil dari kategori artikel, mulai dari artikel terbaru.
  const categoryOf = (post: BlogPost) => ((isEn && post.category_en) || post.category || '').trim();
  const categories = [...new Map(posts.map(post => [categoryOf(post).toLowerCase(), categoryOf(post)])).values()].filter(Boolean).slice(0, 6);

  const filteredPosts = posts.filter(post => {
    if (category && categories.includes(category) && categoryOf(post).toLowerCase() !== category.toLowerCase()) return false;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSearch;
  });

  const handleNewsletterSubmit = () => {
    if (!email.trim()) return;

    fetch('/api/newsletter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email
      })
    })
      .then(() => {
        const targetEmail = settings['email_destination_newsletter'] || 'fikar@indiekraf.com';
        const subject = encodeURIComponent('Pendaftaran Newsletter Insight Indiekraf');
        const body = encodeURIComponent(`Halo Tim Indiekraf,\n\nSaya mendaftar untuk berlangganan Insight Terkurasi Indiekraf.\nEmail Saya: ${email}\n\nTerima kasih.`);
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(targetEmail)}&su=${subject}&body=${body}`, '_blank');

        alert(isEn ? 'Gmail has opened. Press Send in Gmail to finish subscribing.' : 'Gmail sudah dibuka. Tekan Kirim di Gmail untuk menyelesaikan pendaftaran.');
        setEmail('');
      })
      .catch(() => {
        alert(isEn ? 'Failed to submit email' : 'Gagal mengirim email');
      });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPressImage(file);
      setPressImagePreview(URL.createObjectURL(file));
    }
  };

  const handlePressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pressTitle.trim() || !pressSubtitle.trim() || !pressArticle.trim()) {
      alert(isEn ? 'Title, subtitle, and article are required' : 'Judul, sub judul, dan artikel wajib diisi');
      return;
    }

    setIsSubmitting(true);
    try {
      let imageUrl = '';
      if (pressImage) {
        const formData = new FormData();
        formData.append('image', pressImage);
        
        const uploadRes = await fetch('/api/press-release/upload', {
          method: 'POST',
          body: formData,
        });
        const uploadData = await uploadRes.json();
        if (uploadData.success) {
          imageUrl = uploadData.url;
        } else {
          console.warn('Upload image failed:', uploadData.error);
          alert(uploadData.error || (isEn ? 'Failed to upload image. Max 10MB.' : 'Gagal mengunggah gambar. Pastikan ukuran file < 10MB.'));
        }
      }

      const response = await fetch('/api/press-release', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: pressTitle,
          subtitle: pressSubtitle,
          article: pressArticle,
          imageUrl,
        }),
      });

      const targetEmail = settings['email_destination_press_release'] || 'fikar@indiekraf.com';
      const subject = encodeURIComponent(`[RILIS PERS] ${pressTitle}`);
      
      const imageText = `\n\n📷 LAMPIRAN FOTO / GAMBAR:\n(Silakan lampirkan foto/gambar pendukung Rilis Pers Anda secara langsung melalui ikon tombol klip / paperclip 📎 di bagian bawah jendela Gmail ini)`;
      
      const body = encodeURIComponent(`Halo Tim Indiekraf,\n\nBerikut pengajuan Rilis Pers / Berita dari kami:\n\n• Judul: ${pressTitle}\n• Sub Judul: ${pressSubtitle}${imageText}\n\nIsi Artikel:\n${pressArticle}\n\nTerima kasih.`);
      
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(targetEmail)}&su=${subject}&body=${body}`, '_blank');

      alert(isEn ? 'Gmail has opened. Attach your photo, then press Send in Gmail so we receive your press release.' : 'Gmail sudah dibuka. Lampirkan fotonya, lalu tekan Kirim di Gmail supaya rilis pers Anda sampai.');
      setPressTitle('');
      setPressSubtitle('');
      setPressArticle('');
      setPressImage(null);
      setPressImagePreview('');
      setIsPressModalOpen(false);
    } catch (error: any) {
      console.error(error);
      alert(error?.message || (isEn ? 'A system error occurred' : 'Terjadi kesalahan sistem'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const t = {
    id: {
      badge: settings.blog_hero_badge_id || settings.blog_hero_badge || "INDIEKRAF INSIGHT & BERITA",
      title: settings.blog_hero_title_id || settings.blog_hero_title || "Katalog Artikel, Riset & Inspirasi Ekosistem Kreatif",
      subtitle: settings.blog_hero_subtitle_id || settings.blog_hero_subtitle || "Temukan berita industri digital terbaru, analisis trend ekonomi kreatif, tips praktis pertumbuhan bisnis, serta ulasan mendalam komunitas lokal di Indonesia.",
      searchPlaceholder: settings.blog_searchPlaceholder_id || settings.blog_searchPlaceholder || "Cari topik, judul artikel, atau kata kunci...",
      readMore: "Baca Selengkapnya",
      newsletterTitle: settings.blog_newsletter_title_id || "Dapatkan Insight Terkurasi Langsung ke Email",
      newsletterDesc: settings.blog_newsletter_desc_id || "Ringkasan riset tren industri kreatif, tips bisnis, dan info webinar eksklusif yang dikirim setiap Selasa pagi. Tanpa spam.",
      newsletterBadge: settings.blog_newsletter_badge_id || "KIRIM INSIGHT",
      emailPlaceholder: settings.blog_newsletter_placeholder_id || "Masukkan alamat email aktif...",
      pressTitle: settings.blog_press_title_id || settings.blog_press_title || settings.press_title || "Punya Berita atau Rilis Pers Mengenai Brand / Event Anda?",
      pressBadge: settings.blog_press_badge_id || settings.blog_press_badge || settings.press_badge || "KONTRIBUSI PERS / PRESS RELEASE",
      pressDesc: settings.blog_press_desc_id || settings.blog_press_desc || settings.press_desc || "Publikasikan artikel, siaran pers, atau profil tokoh industri kreatif Anda di Indiekraf Media untuk menjangkau puluhan ribu pembaca aktif dan meningkatkan SEO kredibilitas merek Anda.",
      pressBtn: settings.blog_press_btn_id || settings.blog_press_btn || settings.press_btn || "Kirim Rilis Pers Sekarang"
    },
    en: {
      badge: settings.blog_hero_badge_en || "INDIEKRAF INSIGHT & NEWS",
      title: settings.blog_hero_title_en || "Article Catalog, Research & Creative Ecosystem Inspiration",
      subtitle: settings.blog_hero_subtitle_en || "Discover the latest digital industry news, creative economy trend analysis, practical business growth tips, and in-depth reviews of local communities in Indonesia.",
      searchPlaceholder: settings.blog_searchPlaceholder_en || "Search topics, article titles, or keywords...",
      readMore: "Read More",
      newsletterTitle: settings.blog_newsletter_title_en || "Get Curated Insights Directly to Your Email",
      newsletterDesc: settings.blog_newsletter_desc_en || "Summary of creative industry trend research, business tips, and exclusive webinars sent every Tuesday morning with no spam.",
      newsletterBadge: settings.blog_newsletter_badge_en || "SEND INSIGHT",
      emailPlaceholder: settings.blog_newsletter_placeholder_en || "Enter your active email address...",
      pressTitle: settings.blog_press_title_en || settings.blog_press_title || settings.press_title || "Have News or Press Release About Your Brand / Event?",
      pressBadge: settings.blog_press_badge_en || settings.blog_press_badge || settings.press_badge || "PRESS CONTRIBUTION / PRESS RELEASE",
      pressDesc: settings.blog_press_desc_en || settings.blog_press_desc || settings.press_desc || "Publish your article, press release, or creative industry profile on Indiekraf Media to reach tens of thousands of active readers and boost your brand's SEO credibility.",
      pressBtn: settings.blog_press_btn_en || settings.blog_press_btn || settings.press_btn || "Submit Press Release Now"
    }
  };

  const ct = isEn ? t.en : t.id;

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
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  if (articleId && !isLoaded) {
    return <div className="w-full bg-white min-h-screen" />;
  }

  if (selectedPost) {
    return (
      <div className="w-full bg-white min-h-screen pt-0 pb-20">
        {/* Detail Hero Section */}
        <div className="relative w-full h-[65vh] min-h-[450px] overflow-hidden bg-slate-950 flex flex-col justify-between pt-32 pb-12">
          {/* Background Image overlay */}
          <div className="absolute inset-0 z-0">
            {selectedPost.image ? (
              <img loading="lazy" decoding="async"
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-full object-cover opacity-50 scale-102"
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/30" />
          </div>

          {/* Top Controls Container: Absolute/Flex for top left and top right */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            {/* Top Left: Back Button */}
            <SiteLink
              to="blog"
              onNavigate={onBackToList}
              className="site-btn border-white/40 bg-white/10 hover:border-white hover:bg-white/20"
            >
              ← {language === 'id' ? 'Kembali ke Blog' : 'Back to Blog'}
            </SiteLink>
            {/* Top Right: Category Button/Badge */}
            <div className="site-eyebrow text-sky-300">
              {language === 'id' ? selectedPost.category : (selectedPost.category_en || selectedPost.category)}
            </div>
          </div>

          {/* Bottom content: Title and Author */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-auto text-left">
            <h1 className="text-page font-sans font-extrabold text-white leading-tight mb-3 tracking-tight drop-shadow-md max-w-4xl">
              {selectedPost.title}
            </h1>
            <div className="text-sm text-white/80">
              {language === 'id' ? 'Oleh' : 'By'}: {selectedPost.author}
            </div>
          </div>
        </div>

        {/* Content Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <p className="text-sm text-slate-600 font-semibold leading-relaxed mb-10 border-l-4 border-[#0A2472] pl-6 italic">
            {selectedPost.description}
          </p>

          <article className="prose prose-blue max-w-none text-slate-700 leading-relaxed text-sm space-y-6">
            {selectedPost.content ? (
              selectedPost.content.includes('<') && selectedPost.content.includes('>') ? (
                <div dangerouslySetInnerHTML={{ __html: selectedPost.content }} />
              ) : (
                selectedPost.content.split('\n').map((para, i) => (
                  para.trim() ? <p key={i} className="mb-4">{para}</p> : null
                ))
              )
            ) : (
              <p className="text-slate-400 italic">{language === 'id' ? 'Artikel ini belum memiliki isi konten lengkap.' : 'This article does not have full content yet.'}</p>
            )}
          </article>
        </section>
      </div>
    );
  }

  const cardProps = { isEn, readMore: ct.readMore, onOpen: onOpenArticle };

  return (
    <div className="w-full bg-white min-h-screen">
      <PageHeader dark badge={settings[`blog_page_badge_${isEn ? 'en' : 'id'}`]} title={ct.title} subtitle={ct.subtitle}>
        <div className="relative w-full max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 pointer-events-none" />
          <input
            type="search"
            aria-label={ct.searchPlaceholder}
            placeholder={ct.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="site-input py-3.5 pl-11"
          />
        </div>
        <div className="mt-2 flex w-full flex-wrap justify-center gap-2">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(category === name ? '' : name)}
              className="site-chip"
            >
              {name}
            </button>
          ))}
        </div>
      </PageHeader>

      {/* Artikel: satu besar di kiri, dua di kanan, sisanya tiga kolom */}
      <section className="w-full pt-12 md:pt-16 bg-tint">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <AnimatePresence mode="popLayout">
              {filteredPosts.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <PostCard post={filteredPosts[0]} variant="featured" className="lg:col-span-7" {...cardProps} />

                  {filteredPosts.length > 1 && (
                    <div className="lg:col-span-5 flex flex-col gap-6">
                      {filteredPosts.slice(1, 3).map((post) => (
                        <PostCard key={post.id} post={post} variant="side" className="flex-1" {...cardProps} />
                      ))}
                    </div>
                  )}

                  {filteredPosts.length > 3 && (
                    <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredPosts.slice(3).map((post) => (
                        <PostCard key={post.id} post={post} variant="grid" {...cardProps} />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-32 text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 mb-6">
                    <Search className="w-6 h-6 text-slate-300" />
                  </div>
                  <p className="text-slate-400 font-medium tracking-wide">{language === 'id' ? 'TIDAK ADA ARTIKEL DITEMUKAN' : 'NO ARTICLES FOUND'}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. Newsletter & Press Release Section */}
      <section className="w-full pt-12 pb-12 md:pb-16 bg-tint">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Newsletter Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="site-card p-6 md:p-8 flex flex-col justify-between"
            id="blog-newsletter"
          >
            <div>
              <div className="site-eyebrow mb-2">
                {language === 'id' 
                  ? (settings['blog_newsletter_badge_id'] || ct.newsletterBadge || 'KIRIM INSIGHT')
                  : (settings['blog_newsletter_badge_en'] || ct.newsletterBadge || 'SEND INSIGHT')}
              </div>
              <h2 className="text-section font-extrabold text-[#0A2472] tracking-tight mb-3">
                {language === 'id' 
                  ? (settings['blog_newsletter_title_id'] || ct.newsletterTitle || 'Dapatkan Insight Terkurasi Langsung ke Email')
                  : (settings['blog_newsletter_title_en'] || ct.newsletterTitle || 'Get Curated Insights Directly to Your Email')}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                {language === 'id' 
                  ? (settings['blog_newsletter_desc_id'] || 'Rangkuman riset tren industri kreatif, tips bisnis, dan webinar eksklusif yang dikirim setiap hari Selasa pagi tanpa spam.')
                  : (settings['blog_newsletter_desc_en'] || 'Summary of creative industry trend research, business tips, and exclusive webinars sent every Tuesday morning without spam.')}
              </p>
            </div>

            <div className="relative group">
              <input
                type="email"
                placeholder={language === 'id'
                  ? (settings['blog_newsletter_placeholder_id'] || ct.emailPlaceholder || 'Masukkan alamat email aktif...')
                  : (settings['blog_newsletter_placeholder_en'] || ct.emailPlaceholder || 'Enter active email address...')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="site-input pr-14" />
              <button
                onClick={handleNewsletterSubmit}
                className="absolute right-0 inset-y-0 w-11 bg-[#0A2472] text-white rounded-r-box flex items-center justify-center hover:bg-blue-900 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Press Release Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="p-6 md:p-8 rounded-box bg-[#0A2472] text-white relative overflow-hidden flex flex-col justify-between"
            id="blog-press"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />

            <div className="relative z-10">
              <div className="site-eyebrow text-sky-300 mb-2">
                {language === 'id'
                  ? (settings['blog_press_badge_id'] || settings['blog_press_badge'] || settings.press_badge || ct.pressBadge || 'KONTRIBUSI PERS / PRESS RELEASE')
                  : (settings['blog_press_badge_en'] || settings['blog_press_badge'] || settings.press_badge || ct.pressBadge || 'PRESS CONTRIBUTION / PRESS RELEASE')}
              </div>
              <h2 className="text-section font-extrabold tracking-tight mb-3">
                {language === 'id'
                  ? (settings['blog_press_title_id'] || settings['blog_press_title'] || settings.press_title || ct.pressTitle || 'Punya Berita atau Rilis Pers Mengenai Brand / Event Anda?')
                  : (settings['blog_press_title_en'] || settings['blog_press_title'] || settings.press_title || ct.pressTitle || 'Have News or Press Release About Your Brand / Event?')}
              </h2>
              <p className="text-sm text-white/80 leading-relaxed mb-6">
                {language === 'id'
                  ? (settings['blog_press_desc_id'] || settings['blog_press_desc'] || settings.press_desc || ct.pressDesc || 'Publikasikan artikel, siaran pers, atau profil tokoh industri kreatif Anda di Indiekraf Media untuk menjangkau puluhan ribu pembaca aktif dan meningkatkan SEO kredibilitas merek Anda.')
                  : (settings['blog_press_desc_en'] || settings['blog_press_desc'] || settings.press_desc || ct.pressDesc || 'Publish your article, press release, or creative industry profile on Indiekraf Media to reach tens of thousands of active readers and boost your brand\'s SEO credibility.')}
              </p>
            </div>

            <a 
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(settings['email_destination_press_release'] || 'fikar@indiekraf.com')}&su=${encodeURIComponent(language === 'id' ? '[RILIS PERS] Pengajuan Rilis Pers / Berita' : '[PRESS RELEASE] Press Release Submission')}&body=${encodeURIComponent(language === 'id' ? `Halo Tim Indiekraf,\n\nBerikut pengajuan Rilis Pers / Berita dari kami:\n\n• Judul: [Judul Rilis Pers]\n• Sub Judul: [Sub Judul]\n\n📷 LAMPIRAN FOTO / GAMBAR:\n(Silakan lampirkan foto/gambar pendukung Rilis Pers Anda secara langsung melalui ikon tombol klip / paperclip 📎 di bagian bawah jendela Gmail ini)\n\nIsi Artikel:\n[Isi artikel lengkap...]\n\nTerima kasih.` : `Halo Tim Indiekraf,\n\nHere is our Press Release submission:\n\n• Title: [Press Release Title]\n• Subtitle: [Subtitle / Brief Summary]\n\n📷 ATTACHED PHOTO / IMAGE:\n(Please attach your supporting photo/image directly via the paperclip 📎 button at the bottom of this Gmail window)\n\nArticle Content:\n[Full article content...]\n\nThank you.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="site-btn site-btn-alt relative z-10 w-full hover:bg-blue-50 hover:text-[#0A2472]"
            >
              {language === 'id'
                ? (settings['blog_press_btn_id'] || settings['blog_press_btn'] || settings.press_btn || ct.pressBtn || 'Kirim Rilis Pers Sekarang')
                : (settings['blog_press_btn_en'] || settings['blog_press_btn'] || settings.press_btn || ct.pressBtn || 'Submit Press Release Now')}
            </a>
          </motion.div>
        </div>
      </section>

      <Modal
        isOpen={isPressModalOpen}
        onClose={() => {
          if (!isSubmitting) {
            setIsPressModalOpen(false);
          }
        }}
        title={language === 'id' ? 'Kirim Kontribusi Rilis Pers' : 'Submit Press Release Contribution'}
      >
        <form onSubmit={handlePressSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#0A2472] uppercase tracking-wider">
                {language === 'id' ? 'Judul Rilis Pers' : 'Press Release Title'}
              </label>
              <input
                type="text"
                required
                value={pressTitle}
                onChange={(e) => setPressTitle(e.target.value)}
                placeholder={language === 'id' ? 'Contoh: Peluncuran Produk Baru Indiekraf...' : 'Example: Indiekraf New Product Launch...'}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-box text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#0A2472] uppercase tracking-wider">
                {language === 'id' ? 'Sub Judul / Ringkasan Singkat' : 'Subtitle / Brief Summary'}
              </label>
              <input
                type="text"
                required
                value={pressSubtitle}
                onChange={(e) => setPressSubtitle(e.target.value)}
                placeholder={language === 'id' ? 'Ringkasan rilis pers dalam satu kalimat...' : 'One-sentence summary of the press release...'}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-box text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#0A2472] uppercase tracking-wider">
                  {language === 'id' ? 'Gambar Rilis Pers' : 'Press Release Image'}
                </label>
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-slate-200 border-dashed rounded-box cursor-pointer bg-slate-50 hover:bg-slate-100/50 transition-colors relative overflow-hidden group">
                    {pressImagePreview ? (
                      <>
                        <img loading="lazy" decoding="async" src={pressImagePreview} alt="Preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white text-xs font-bold uppercase tracking-wider">
                          {language === 'id' ? 'Ganti Gambar' : 'Change Image'}
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                        <Sparkles className="w-6 h-6 text-[#0A2472]/40 mb-2 animate-pulse" />
                        <p className="mb-1 text-xs text-slate-600 font-semibold">
                          {language === 'id' ? 'Klik untuk unggah gambar' : 'Click to upload image'}
                        </p>
                        <p className="text-xs text-slate-400">PNG, JPG, JPEG (Max. 5MB)</p>
                      </div>
                    )}
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                  </label>
                </div>
                <p className="text-xs text-indigo-600 font-semibold mt-1">
                  {language === 'id' 
                    ? '💡 Catatan: File foto juga dapat dilampirkan langsung di Gmail melalui tombol paperclip.' 
                    : '💡 Note: Image file can also be attached directly in Gmail via the paperclip icon.'}
                </p>
              </div>
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="block text-xs font-bold text-[#0A2472] uppercase tracking-wider">
                {language === 'id' ? 'Isi Artikel Lengkap' : 'Full Article Content'}
              </label>
              <textarea
                required
                rows={7}
                value={pressArticle}
                onChange={(e) => setPressArticle(e.target.value)}
                placeholder={language === 'id' ? 'Masukkan seluruh isi konten rilis pers di sini secara mendetail...' : 'Enter the complete body content of your press release here in detail...'}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-box text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all resize-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => setIsPressModalOpen(false)}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-box transition-colors duration-200 disabled:opacity-50"
            >
              {language === 'id' ? 'Batal' : 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 bg-[#0A2472] hover:bg-blue-800 text-white font-bold text-xs rounded-box transition-colors duration-200 flex items-center gap-2 shadow-lg shadow-blue-900/10 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {language === 'id' ? 'Mengirim...' : 'Submitting...'}
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  {language === 'id' ? 'Kirim Rilis Pers' : 'Submit Press Release'}
                </>
              )}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
}

import React from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, X, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

interface PortfolioProps {
  isModal?: boolean;
}

export default function Portfolio({ isModal = false }: PortfolioProps) {
  const { t, language, settings } = useLanguage();
  const { style } = useTheme();

  const floatingIcons = [
    { src: settings?.portfolio_hero_image_left || '/icon-kiri.png', alt: 'Icon Kiri', className: 'top-32 left-[2%] lg:left-[5%]' },
    { src: settings?.portfolio_hero_image_right || '/icon-kanan.png', alt: 'Icon Kanan', className: 'top-32 right-[2%] lg:right-[5%]' },
  ];


  const [projects, setProjects] = React.useState<any[]>([
    {
      id: 'mcc',
      image_url: '/gambar.jpg',
      category: 'UI/UX DESIGN',
      category_en: 'UI/UX DESIGN',
      title: 'Malang Creative Center',
      title_en: 'Malang Creative Center',
      tag: 'TERBARU',
      tag_en: 'NEW'
    },
    {
      id: 'batu',
      image_url: '/gambar.jpg',
      category: 'BRANDING',
      category_en: 'BRANDING',
      title: 'Pariwisata Kota Batu',
      title_en: 'Batu City Tourism',
      tag: 'POPULER',
      tag_en: 'POPULAR'
    },
    {
      id: 'umkm',
      image_url: '/gambar.jpg',
      category: 'DIGITAL MARKETING',
      category_en: 'DIGITAL MARKETING',
      title: 'UMKM Go Digital',
      title_en: 'UMKM Go Digital',
      tag: 'TERBAIK',
      tag_en: 'BEST'
    },
  ]);

  React.useEffect(() => {
    fetch('/api/portfolio')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(() => { });
  }, []);

  const [activePopupProject, setActivePopupProject] = React.useState<any | null>(null);

  React.useEffect(() => {
    if (activePopupProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activePopupProject]);

  const content = (
    <div className={isModal ? "" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"}>

      {/* Header */}
      {!isModal && (
        <div className="text-center max-w-3xl mx-auto mb-16" id="portfolio-header">
          <div className="inline-flex items-center px-3 py-1 rounded-[10px] text-xs font-bold bg-[#0A2472]/5 text-[#0A2472] tracking-wider uppercase font-mono mb-4">
            {t('portfolio.badge')}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-extrabold text-[#0A2472] tracking-tight leading-tight">
            {t('portfolio.title')}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-500 leading-relaxed font-medium">
            {t('portfolio.subtitle')}
          </p>
        </div>
      )}

      {/* Projects Grid */}
      <div className={`grid grid-cols-1 md:grid-cols-2 ${isModal ? 'lg:grid-cols-3' : 'lg:grid-cols-3'} gap-8`} id="portfolio-grid">
        {projects.map((project, i) => {
          const isPopup = project.action_type === 'popup';
          const hasLink = Boolean(project.link_url && project.link_url.trim());

          const handleClick = (e: React.MouseEvent) => {
            if (isPopup || !hasLink) {
              e.preventDefault();
              setActivePopupProject(project);
            }
          };

          return (
            <motion.a
              key={i}
              href={hasLink ? project.link_url : '#'}
              target={hasLink ? '_blank' : '_self'}
              rel="noopener noreferrer"
              onClick={handleClick}
              whileHover={{ y: -6 }}
              className="block bg-slate-50 rounded-[10px] overflow-hidden border border-slate-100 group shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer"
              id={`portfolio-project-${i}`}
            >
              {/* Image box */}
              <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-100">
                <img
                  src={project.image_url || project.image || '/gambar.jpg'}
                  alt={language === 'id' ? project.title : (project.title_en || project.title)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex items-center space-x-2 text-white font-bold text-sm">
                    <span>{isPopup ? (language === 'id' ? 'Lihat Gambar' : 'View Image') : t('portfolio.viewDetail')}</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
                {/* Floating Tag */}
                {(project.tag || project.tag_en) && (
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-[10px] text-xs font-bold text-[#0A2472] shadow-sm uppercase">
                    {language === 'id' ? project.tag : (project.tag_en || project.tag)}
                  </div>
                )}
              </div>

              {/* Text content */}
              <div className="p-6">
                <p className="text-xs font-bold tracking-widest text-[#0A2472] uppercase font-mono mb-2">
                  {language === 'id' ? project.category : (project.category_en || project.category)}
                </p>
                <h3 className="text-sm sm:text-base md:text-lg font-sans font-bold text-[#0A2472] group-hover:text-[#0A2472] transition-colors line-clamp-1">
                  {language === 'id' ? project.title : (project.title_en || project.title)}
                </h3>
              </div>
            </motion.a>
          );
        })}
      </div>

      {/* Lightbox Modal Portaled to Document Body */}
      {activePopupProject && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActivePopupProject(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full flex flex-col max-h-[88vh] relative border border-white/20 overflow-hidden z-[100000]"
            onClick={e => e.stopPropagation()}
          >
            <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80 shrink-0">
              <div className="pr-4">
                <span className="text-[9px] font-extrabold text-[#0A2472] uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                  {language === 'id' ? activePopupProject.category : (activePopupProject.category_en || activePopupProject.category)}
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-[#0A2472] mt-0.5 line-clamp-1">
                  {language === 'id' ? (activePopupProject.title || activePopupProject.title_en) : (activePopupProject.title_en || activePopupProject.title)}
                </h3>
              </div>
              <button
                onClick={() => setActivePopupProject(null)}
                className="p-1.5 sm:p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors shrink-0 cursor-pointer"
                title="Tutup Modal"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
            <div className="p-3 sm:p-4 bg-slate-950 flex items-center justify-center flex-1 min-h-[220px] overflow-hidden">
              <img
                src={activePopupProject.popup_image_url || activePopupProject.image_url || activePopupProject.image || '/gambar.jpg'}
                alt={activePopupProject.title}
                className="max-h-[48vh] sm:max-h-[54vh] w-auto max-w-full object-contain rounded-lg shadow-2xl block"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (target.src !== window.location.origin + '/gambar.jpg') {
                    target.src = '/gambar.jpg';
                  }
                }}
              />
            </div>
            <div className="px-4 py-3 sm:px-5 sm:py-4 bg-white border-t border-slate-100 shrink-0">
              <p className="text-xs text-slate-600 leading-relaxed font-medium line-clamp-3">
                {language === 'id' ? (activePopupProject.description || activePopupProject.description_en) : (activePopupProject.description_en || activePopupProject.description)}
              </p>
              {activePopupProject.link_url && (
                <div className="mt-2.5 flex justify-end">
                  <a
                    href={activePopupProject.link_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0A2472] text-white text-xs font-bold rounded-xl hover:bg-blue-900 transition-all shadow-md active:scale-95"
                  >
                    <span>{language === 'id' ? 'Buka Link Proyek' : 'Visit Project Link'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );

  if (isModal) {
    return content;
  }

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {!isModal && style !== 'clean' && (
        <div className="absolute inset-0 z-0 pointer-events-none hidden md:block" style={{ perspective: '1000px' }}>
          {floatingIcons.map(({ src, alt, className }, index) => (
            <motion.div
              key={index}
              animate={{
                y: [0, -20, 0],
                rotateX: [0, 10, 0],
                rotateY: [0, 15, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 1.5
              }}
              className={`absolute w-28 h-28 lg:w-36 lg:h-36 flex items-center justify-center drop-shadow-[0_20px_20px_rgba(0,0,0,0.15)] ${className}`}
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
      )}

      {content}
    </section>
  );
}

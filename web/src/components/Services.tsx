import React from 'react';
import { Newspaper, Check, ArrowRight } from 'lucide-react';
import { readList } from '../content';
import { siteIcon } from '../icons';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const themeStyles: Record<string, {
  iconBg: string;
  bulletColor: string;
  linkColor: string;
  topBarBg: string;
  glowColor: string;
  glowHex: string;
  borderColor: string;
  accentBg: string;
  textActive: string;
}> = {
  navy: {
    iconBg: 'bg-[#0A2472]/10 text-[#0A2472]',
    bulletColor: 'text-[#0A2472]',
    linkColor: 'text-[#0A2472] hover:text-[#0A2472]/80',
    topBarBg: 'bg-[#0A2472]',
    glowColor: 'from-blue-600/20 to-[#0A2472]/10',
    glowHex: '#0A2472',
    borderColor: 'border-[#0A2472]',
    accentBg: 'bg-[#0A2472]/5',
    textActive: 'text-[#0A2472]',
  },
  ice: {
    iconBg: 'bg-[#2563EB]/10 text-[#2563EB]',
    bulletColor: 'text-[#2563EB]',
    linkColor: 'text-[#2563EB] hover:text-[#2563EB]/80',
    topBarBg: 'bg-[#2563EB]',
    glowColor: 'from-[#2563EB]/20 to-[#0A2472]/10',
    glowHex: '#2563EB',
    borderColor: 'border-[#2563EB]',
    accentBg: 'bg-[#2563EB]/5',
    textActive: 'text-[#2563EB]',
  },
};

interface ServicesProps {
  onScrollTo?: (id: string) => void;
}

export default function Services({ onScrollTo }: ServicesProps) {
  const { style } = useTheme();
  const { t, language, settings } = useLanguage();
  const [activeId, setActiveId] = React.useState('media');

  const servicesList = React.useMemo(() => {
    const lang = language === 'id' ? 'id' : 'en';
    return readList(settings, 'services_pillars_list').map((p) => ({
      id: p.id as string,
      title: (lang === 'id' ? p.title : p.title_en) as string,
      description: p[`description_${lang}`] as string,
      iconName: p.icon as string,
      bullets: p.cards.map((c: any) => (lang === 'id' ? c.title : c.title_en)) as string[],
      image_url: p.image_url as string,
      img_tag: p[`img_tag_${lang}`] as string,
      img_desc: (p[`img_desc_${lang}`] || p[`description_${lang}`]) as string,
    }));
  }, [settings, language]);

  // Ensure activeId points to a valid pillar when servicesList is ready
  React.useEffect(() => {
    if (servicesList.length > 0 && (!activeId || !servicesList.some(s => s.id === activeId))) {
      setActiveId(servicesList[0].id);
    }
  }, [servicesList, activeId]);

  const serviceVisuals = React.useMemo(() => {
    const visuals: Record<string, { image: string; tag: string; description: string }> = {};
    servicesList.forEach((s) => {
      visuals[s.id] = {
        image: s.image_url || '/gambar.jpg',
        tag: s.img_tag || '',
        description: s.img_desc || '',
      };
    });
    return visuals;
  }, [servicesList]);

  // Fallback to first pillar visual if activeId is invalid or still loading
  const currentActiveId = (activeId && serviceVisuals[activeId]) ? activeId : (servicesList[0]?.id || 'media');
  const currentVisual = serviceVisuals[currentActiveId] || {
    image: '/gambar.jpg',
    tag: 'Layanan Indiekraf',
    description: ''
  };

  // Keterangan di gambar hanya tampil kalau isinya beda dari teks di sebelahnya.
  const activeService = servicesList.find(s => s.id === currentActiveId);
  const showCaption = Boolean(currentVisual.description) && currentVisual.description.trim() !== (activeService?.description || '').trim();

  const containerRef = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end 60%"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001
  });

  const hasAutoScrolledRef = React.useRef(false);

  React.useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest >= 0.98) {
        if (!hasAutoScrolledRef.current) {
          hasAutoScrolledRef.current = true;
          const pricingSection = document.getElementById('pricing');
          if (pricingSection) {
            pricingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      } else if (latest < 0.85) {
        hasAutoScrolledRef.current = false;
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Track scrolling items on desktop to update the active sticky visual
  React.useEffect(() => {
    if (servicesList.length === 0) return;
    const observerOptions = {
      root: null,
      rootMargin: '-35% 0px -45% 0px', // Focused perfectly on the active page section
      threshold: 0.15,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Extracts service ID from the target element ID
          const match = entry.target.id.match(/^service-container-(.+)$/);
          if (match && match[1]) {
            setActiveId(match[1]);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    // Observe each desktop container
    servicesList.forEach((service) => {
      const element = document.getElementById(`service-container-${service.id}`);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [servicesList]);

  const activeIndex = servicesList.findIndex(s => s.id === currentActiveId);
  const activeTheme = activeIndex % 2 === 0 ? themeStyles.navy : themeStyles.ice;

  const servicesTitle = language === 'id'
    ? (settings['services.title_id'] || settings['services_hero_title_id'] || settings['services.title'] || t('services.title'))
    : (settings['services.title_en'] || settings['services_hero_title_en'] || 'Our Services & Ecosystem');

  const servicesSubtitle = language === 'id'
    ? (settings['services.subtitle_id'] || settings['services_hero_subtitle_id'] || settings['services.subtitle'] || t('services.subtitle'))
    : (settings['services.subtitle_en'] || settings['services_hero_subtitle_en'] || 'We present four main pillars to support your business digital transformation journey.');

  return (
    <section id="services" className="py-12 md:py-16 bg-white relative lg:min-h-screen flex items-center">
      {/* Background container that safely clips background glow without breaking position: sticky */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Background decorations with dynamic gradient matching active category */}
        {style === 'mesh' && (
          <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        )}
        
        {/* Active theme glow effect */}
        <div 
          className="absolute right-0 top-1/4 w-[500px] h-[500px] rounded-full blur-[160px] opacity-20 transition-all duration-1000 ease-in-out"
          style={{ backgroundColor: activeTheme?.glowHex || '#0A2472' }}
        />
        <div 
          className="absolute left-10 bottom-1/4 w-[400px] h-[400px] rounded-full blur-[140px] opacity-10 transition-all duration-1000 ease-in-out"
          style={{ backgroundColor: activeTheme?.glowHex || '#0A2472' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Header - Elegant Centered Layout (Mobile/Tablet Only) */}
        <div className="max-w-3xl mb-8 md:mb-10 lg:hidden" id="services-header">
          <h2 className="text-section font-sans font-extrabold text-[#0A2472] tracking-tight leading-tight mt-2">
            {servicesTitle}
          </h2>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed font-sans">
            {servicesSubtitle}
          </p>
        </div>

        {/* 1. DESKTOP LAYOUT (Sticky side-by-side) */}
        <div className="hidden lg:grid grid-cols-12 gap-16 items-start" id="services-desktop-layout">
          
          {/* Left Sticky Column - Header & Image Gallery (Perfect 50/50 with Right Column) */}
          <div className="col-span-6 sticky top-[110px] self-start w-full z-10 space-y-6 pb-6" id="services-sticky-panel">
            {/* Header embedded inside sticky column above the image */}
            <div className="space-y-3 pr-4">
              <h2 className="text-section font-sans font-extrabold text-[#0A2472] tracking-tight leading-tight">
                {servicesTitle}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-sans">
                {servicesSubtitle}
              </p>
            </div>

            {/* Sticky Image Card */}
            <div className="relative h-[340px] w-full site-card overflow-hidden bg-slate-950">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentActiveId}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img loading="lazy" decoding="async"
                    src={currentVisual.image || '/gambar.jpg'}
                    alt={currentVisual.tag || 'Layanan Indiekraf'}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/gambar.jpg';
                    }}
                    className="w-full h-full object-cover opacity-90 transition-transform duration-700 hover:scale-105"
                  />
                  {/* Elegant overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                  
                  {/* Floating Pillar Tag */}
                  <div className="absolute top-5 left-5">
                    <span className="text-xs font-sans tracking-wider text-white uppercase font-bold bg-[#0A2472] px-3.5 py-2 rounded-box border border-white/10 shadow-sm">
                      {currentVisual.tag}
                    </span>
                  </div>

                  {/* Caption description */}
                  {showCaption && (
                    <div className="absolute bottom-6 inset-x-6 text-white">
                      <p className="text-sm text-slate-200 leading-relaxed">
                        {currentVisual.description}
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Scrolling Column - Clean Typography Content (Balanced 50/50 with Left Column) */}
          <div className="col-span-6 relative" id="services-scrolling-panel" ref={containerRef}>
            {/* Background static vertical track line */}
            <div 
              className="hidden lg:block absolute left-6 top-[118px] bottom-[40px] w-0.5 bg-slate-200/60 rounded-full pointer-events-none" 
              id="services-scroll-track"
            />

            {/* Animated drawing line */}
            <motion.div 
              className="hidden lg:block absolute left-6 top-[118px] bottom-[40px] w-0.5 bg-[#0A2472] rounded-full origin-top pointer-events-none"
              style={{ scaleY }}
              id="services-scroll-line"
            />

            {/* Spacer to push first service content down to align with track line without layout mismatch */}
            <div className="hidden lg:block h-[70px] pointer-events-none" />

            {servicesList.map((service, idx) => {
               const IconComponent = siteIcon(service.iconName, Newspaper);
               const theme = idx % 2 === 0 ? themeStyles.navy : themeStyles.ice;
               const isActive = currentActiveId === service.id;

               return (
                 <div
                   key={service.id}
                   id={`service-container-${service.id}`}
                   className={`flex flex-col justify-start scroll-mt-48 transition-all duration-500 ease-out pl-12 relative min-h-[350px] last:min-h-0 pt-12 pb-6 ${
                     isActive 
                       ? 'opacity-100' 
                       : 'opacity-50 hover:opacity-80'
                   }`}
                 >
                   {/* Outer left border wrapper with unified continuous track line and integrated layout */}
                   <div className="transition-all duration-500 flex flex-col justify-start w-full">
                     <div className="space-y-4">
                       {/* Number identifier with custom icon */}
                       <div className="flex items-center space-x-3">
                         <span className={`text-section font-sans font-extrabold tracking-wider transition-colors duration-500 ${
                           isActive ? 'text-[#0A2472]' : 'text-slate-300'
                         }`}>
                           {String(idx + 1).padStart(2, '0')}
                         </span>
                         <span className="h-px w-8 bg-slate-200" />
                         <div className={`site-icon`}>
                           <IconComponent className="w-5 h-5" />
                         </div>
                       </div>

                       {/* Title */}
                       <h3 className="text-sub font-sans font-bold text-[#0A2472] leading-tight">
                         {service.title}
                       </h3>

                       {/* Description */}
                       <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                         {service.description}
                       </p>

                       {/* Bullet Points with clean custom card layouts */}
                       <div className="grid grid-cols-2 gap-2 max-w-xl">
                         {service.bullets.map((bullet, index) => (
                           <div 
                             key={index} 
                             className={`flex items-center space-x-2.5 text-xs text-slate-700 font-medium p-2 rounded-box border border-[#0A2472]/10 bg-white`}
                           >
                             <div className={`p-1 rounded-full ${isActive ? theme.iconBg : 'bg-slate-100 text-slate-400'} shrink-0 transition-colors`}>
                               <Check className="w-3 h-3" />
                             </div>
                             <span>{bullet}</span>
                           </div>
                         ))}
                       </div>
                     </div>
                   </div>
                 </div>
               );
             })}
          </div>

        </div>

        {/* 2. MOBILE LAYOUT (Responsive Stacked Cards with Beautiful Integrated Images) */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-8" id="services-mobile-layout">
          {servicesList.map((service, idx) => {
            const IconComponent = siteIcon(service.iconName, Newspaper);
            const theme = idx % 2 === 0 ? themeStyles.navy : themeStyles.ice;
            const visual = serviceVisuals[service.id];

            return (
              <div
                key={service.id}
                className="site-card overflow-hidden flex flex-col h-full"
                id={`service-mobile-card-${service.id}`}
              >
                {/* Embed Image Above Content for Mobile */}
                <div className="relative h-56 w-full bg-slate-950 overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src={visual?.image || '/gambar.jpg'}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/gambar.jpg';
                    }}
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-xs font-sans tracking-wider text-white uppercase font-bold bg-[#0A2472] px-2.5 py-1 rounded-box">
                      {visual?.tag}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="text-sub font-sans font-bold text-white/40 tracking-wider">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header with Icon */}
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-sub font-sans font-bold text-[#0A2472] leading-tight">
                        {service.title}
                      </h3>
                      <div className={`site-icon`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {service.description}
                    </p>

                    {/* Bullet Points */}
                    <div className="grid grid-cols-1 gap-2">
                      {service.bullets.map((bullet, index) => (
                        <div key={index} className="flex items-center space-x-2 text-xs text-slate-600 font-medium p-2 bg-white rounded-box border border-[#0A2472]/10">
                          <div className={`p-0.5 rounded-full ${theme.iconBg} shrink-0`}>
                            <Check className="w-3 h-3" />
                          </div>
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}



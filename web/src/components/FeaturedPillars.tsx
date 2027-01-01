import React, { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { readList } from '../content';

export default function FeaturedPillars() {
  const { style } = useTheme();
  const { settings } = useLanguage();
  const { language } = useLanguage();

  const pillarsData = useMemo(
    () => readList(settings, 'hero_pillars_list').map((item) => ({
      ...item,
      title: language === 'en' ? (item.title_en || item.title_id) : (item.title_id || item.title_en),
      category: language === 'en' ? (item.category_en || item.category_id) : (item.category_id || item.category_en),
    })),
    [settings, language],
  );

  // Cukup banyak salinan supaya layar lebar (sampai 3840px) tidak kehabisan kartu.
  const copies = Math.ceil(3840 / (pillarsData.length * 200)) + 1;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
    if (!link) return;
    if (link.startsWith('#')) {
      e.preventDefault();
      const targetId = link.replace('#', '');
      
      // Check if target is a services pillar and scroll to the services section container
      const targetPillars = ['media', 'studio', 'academy', 'insight'];
      const isServicesPillar = targetPillars.includes(targetId);
      const elementId = isServicesPillar ? 'services' : targetId;
      
      const element = document.getElementById(elementId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (!link.startsWith('http://') && !link.startsWith('https://')) {
      e.preventDefault();
      window.open(`https://${link}`, '_blank');
    }
  };

  return (
    <div 
      className="w-full relative z-30 select-none overflow-hidden py-1 bg-transparent" 
      id="pillars"
    >
      {/* Background brand blue glowing aura (if glow theme is active) */}
      {style === 'glow' && (
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-blue-600/5 rounded-full blur-[130px]" />
        </div>
      )}

      {/* Kartu berjalan terus; berhenti saat disentuh kursor atau dipilih lewat keyboard. */}
      <div className="pillar-marquee relative z-10 overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-8 sm:w-20 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-8 sm:w-20 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />
        <div
          className="pillar-track flex w-max"
          style={{ '--pillar-shift': `${-100 / copies}%`, '--pillar-duration': `${pillarsData.length * 5.5}s` } as React.CSSProperties}
        >
          {Array.from({ length: copies }, (_, copy) => pillarsData.map((item) => (
            <a
              href={item.link}
              onClick={(e) => handleClick(e, item.link)}
              key={`${item.id}-${copy}`}
              tabIndex={copy === 0 ? undefined : -1}
              aria-hidden={copy === 0 ? undefined : true}
              className="group block shrink-0 text-left w-[206px] sm:w-[246px] lg:w-[286px] pr-4 lg:pr-6"
              id={`pillar-card-${item.id}-${copy}`}
            >
              <div className="aspect-[16/10] rounded-box overflow-hidden bg-slate-100 border border-[#0A2472]/10">
                <img
                  src={item.image}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 text-sub font-sans font-bold text-[#0A2472] leading-snug flex items-center gap-1">
                {item.title}
                <ArrowUpRight className="w-4 h-4 shrink-0 text-blue-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 leading-snug">{item.category}</p>
            </a>
          )))}
        </div>
      </div>
    </div>
  );
}

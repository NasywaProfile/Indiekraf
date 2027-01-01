import React from 'react';
import { Users } from 'lucide-react';
import { readList } from '../content';
import { siteIcon } from '../icons';
import { useLanguage } from '../context/LanguageContext';

function AnimatedNumber({ value }: { value: string }) {
  const numericString = value.replace(/[^0-9]/g, '');
  const target = parseInt(numericString, 10) || 0;
  const suffix = value.replace(/[0-9.]/g, '');
  const hasDots = value.includes('.');

  const [current, setCurrent] = React.useState(0);
  const elementRef = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    let observer: IntersectionObserver;
    let animationFrameId: number;

    const startAnimation = () => {
      const duration = 1200; // 1.2 seconds animation duration
      const startTime = performance.now();
      
      // Let's start the animation from 70% of the target value (or 0 if target is small, e.g. 10)
      const startValue = target > 50 ? Math.floor(target * 0.7) : 0;

      const update = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (easeOutQuad)
        const easeProgress = progress * (2 - progress);
        
        const currentValue = Math.floor(startValue + (target - startValue) * easeProgress);
        setCurrent(currentValue);

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(update);
        } else {
          setCurrent(target);
        }
      };

      animationFrameId = requestAnimationFrame(update);
    };

    if (elementRef.current) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect(); // Only animate once when it comes into view
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(elementRef.current);
    }

    return () => {
      if (observer) observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, [target]);

  // Format with Indonesian thousand separator if hasDots is true
  const formatNumber = (num: number) => {
    if (hasDots) {
      return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }
    return num.toString();
  };

  return (
    <span ref={elementRef} className="tabular-nums">
      {formatNumber(current)}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const { t, settings, language } = useLanguage();

  const statsList = readList(settings, 'stats_list_data').map((stat) => ({
    ...stat,
    displayLabel: language === 'id' ? (stat.labelId || stat.labelEn) : (stat.labelEn || stat.labelId),
  }));

  const gridColsClass = statsList.length === 1 ? 'grid-cols-1' :
                        statsList.length === 2 ? 'grid-cols-1 sm:grid-cols-2' :
                        statsList.length === 3 ? 'grid-cols-1 sm:grid-cols-3' :
                        statsList.length === 4 ? 'grid-cols-2 lg:grid-cols-4' :
                        'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5';

  const statsTitle = language === 'id'
    ? (settings['stats.title_id'] || settings['stats_title_id'] || settings['stats_title'] || t('stats.title'))
    : (settings['stats.title_en'] || settings['stats_title_en'] || 'Hundreds of Businesses & Institutions Have Grown With Us.');

  const statsBadge = language === 'id'
    ? (settings['stats.badge_id'] || settings['stats_badge_id'] || settings['stats_badge'] || t('stats.badge'))
    : (settings['stats.badge_en'] || settings['stats_badge_en'] || 'OUR REACH AND CREDIBILITY DATA');

  const statsBottom = language === 'id'
    ? (settings['stats.bottom_id'] || settings['stats_bottom_id'] || settings['stats_bottom'] || t('stats.bottom'))
    : (settings['stats.bottom_en'] || settings['stats_bottom_en'] || 'From local startups to top universities — we are your reliable creative partner for growth.');

  return (
    <section id="stats" className="py-10 md:py-12 bg-[#0A2472] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Header */}
        <div className="max-w-3xl mb-8 md:mb-10" id="stats-header">
          <p className="site-eyebrow text-sky-300">{statsBadge}</p>
          <h2 className="mt-2 text-section font-sans font-extrabold tracking-tight leading-tight text-balance">
            {statsTitle}
          </h2>
        </div>

        {/* Angka: satu baris dengan garis pemisah, tanpa kotak terpisah */}
        <dl className={`grid ${gridColsClass} gap-x-6 gap-y-8`} id="stats-grid">
          {statsList.map((stat, i) => {
            const IconComponent = siteIcon(stat.iconName, Users);
            return (
              <div
                key={stat.id || i}
                className="flex flex-col-reverse justify-end border-l-2 border-sky-400/40 pl-4"
                id={`stat-card-${stat.id}`}
              >
                <dt className="mt-1.5 text-sm text-white/75 font-medium leading-snug flex items-start gap-1.5">
                  <IconComponent className="w-4 h-4 mt-px shrink-0 text-sky-300" />
                  <span className="min-w-0">{stat.displayLabel}</span>
                </dt>
                <dd className="text-section font-sans font-extrabold tracking-tight leading-none" id={`stat-val-${stat.id}`}>
                  <AnimatedNumber value={String(stat.value || '').replace(/\s+(?=\D*$)/, '')} />
                </dd>
              </div>
            );
          })}
        </dl>

        {/* Bottom Quote */}
        <p className="mt-8 md:mt-10 text-sm text-white/70 leading-relaxed" id="stats-bottom-text">
          {statsBottom}
        </p>

      </div>
    </section>
  );
}

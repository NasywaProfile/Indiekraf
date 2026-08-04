import React from 'react';
import { pricingPlans } from '../data';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const themeStyles = {
  navy: {
    btnBg:
      'bg-[#2563EB] border-2 border-[#2563EB] text-white hover:bg-[#1D4ED8]',
  },
  bestValue: {
    btnBg:
      'bg-[#2563EB] border-2 border-[#2563EB] text-white hover:bg-[#1D4ED8]',
  },
};

interface PricingProps {
  onScrollTo: (id: string) => void;
}

const defaultHomePricingPlans = [
  {
    id: 'plan-1',
    name: 'Indiekraf Media Placement',
    name_en: 'Indiekraf Media Placement',
    subtitle: 'Untuk Bisnis Rintisan & Brand',
    subtitle_en: 'For Startups & Brands',
    price: 'Rp 2,5 Juta',
    price_en: 'IDR 2.5 Million',
    unit: '/ project',
    unit_en: '/ project',
    badge: 'STARTER',
    badge_en: 'STARTER',
    is_best_value: false,
    bullets: [
      'Liputan Media & Press Release',
      'Publikasi Sosial Media Indiekraf',
      'Penulisan Artikel Promosi',
      'Laporan Performa Publikasi'
    ],
    bullets_en: [
      'Media Coverage & Press Release',
      'Indiekraf Social Media Publication',
      'Promotional Article Writing',
      'Publication Performance Report'
    ],
    btn_text_id: 'Pilih Paket',
    btn_text_en: 'Choose Package',
    link: 'contact'
  },
  {
    id: 'plan-2',
    name: 'Indiekraf Creative Studio',
    name_en: 'Indiekraf Creative Studio',
    subtitle: 'Solusi Agensi Kreatif Terpadu',
    subtitle_en: 'Integrated Creative Agency Solution',
    price: 'Rp 7,5 Juta',
    price_en: 'IDR 7.5 Million',
    unit: '/ bulan',
    unit_en: '/ month',
    badge: 'BEST VALUE',
    badge_en: 'BEST VALUE',
    is_best_value: true,
    bullets: [
      'Desain Identitas Brand & UI/UX',
      'Pengembangan Website & App',
      'Konten Digital & Copywriting',
      'Dedicated Creative Specialist'
    ],
    bullets_en: [
      'Brand Identity & UI/UX Design',
      'Website & App Development',
      'Digital Content & Copywriting',
      'Dedicated Creative Specialist'
    ],
    btn_text_id: 'Pilih Paket Popular',
    btn_text_en: 'Choose Popular Package',
    link: 'contact'
  },
  {
    id: 'plan-3',
    name: 'Indiekraf Academy',
    name_en: 'Indiekraf Academy',
    subtitle: 'In-House Training & Class',
    subtitle_en: 'In-House Training & Class',
    price: 'Rp 5,0 Juta',
    price_en: 'IDR 5.0 Million',
    unit: '/ batch',
    unit_en: '/ batch',
    badge: 'PRO',
    badge_en: 'PRO',
    is_best_value: false,
    bullets: [
      'Workshop Terstruktur 3-5 Hari',
      'Pemateri Praktisi Profesional',
      'Sertifikat Workshop & Modul',
      'Pendampingan & Evaluasi'
    ],
    bullets_en: [
      'Structured 3-5 Days Workshop',
      'Professional Practitioner Speakers',
      'Workshop Certificate & Module',
      'Mentorship & Evaluation'
    ],
    btn_text_id: 'Pilih Paket',
    btn_text_en: 'Choose Package',
    link: 'contact'
  },
  {
    id: 'plan-4',
    name: 'Indiekraf Insight Center',
    name_en: 'Indiekraf Insight Center',
    subtitle: 'Data & Market Intelligence',
    subtitle_en: 'Data & Market Intelligence',
    price: 'Rp 12,5 Juta',
    price_en: 'IDR 12.5 Million',
    unit: '/ riset',
    unit_en: '/ research',
    badge: 'ENTERPRISE',
    badge_en: 'ENTERPRISE',
    is_best_value: false,
    bullets: [
      'Riset Pasar & Ekonomi Kreatif',
      'Analisis Data Primar & Sekunder',
      'Laporan Komprehensif & Strategy',
      'Konsultasi Eksklusif Analis'
    ],
    bullets_en: [
      'Market & Creative Economy Research',
      'Primary & Secondary Data Analysis',
      'Comprehensive Report & Strategy',
      'Exclusive Analyst Consultation'
    ],
    btn_text_id: 'Hubungi Kami',
    btn_text_en: 'Contact Us',
    link: 'contact'
  }
];

export default function Pricing({ onScrollTo }: PricingProps) {
  const { style } = useTheme();
  const { t, language, settings } = useLanguage();
  const isEn = (language || '').toLowerCase().startsWith('en');

  const plans = React.useMemo(() => {
    if (settings && settings['home_pricing_plans']) {
      try {
        const parsed = JSON.parse(settings['home_pricing_plans']);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.slice(0, 4);
        }
      } catch (e) {}
    }
    return defaultHomePricingPlans;
  }, [settings]);

  const pricingTitle = isEn
    ? (settings['pricing_hero_title_en'] || settings['pricing.badge_en'] || 'Transparent Pricelist for Your Growth')
    : (settings['pricing_hero_title_id'] || settings['pricing.badge_id'] || settings['pricing.badge'] || t('pricing.badge'));

  const pricingSubtitle = isEn
    ? (settings['pricing_hero_subtitle_en'] || settings['pricing.subtitle_en'] || 'Select the ideal package according to your business scale and digital growth target.')
    : (settings['pricing_hero_subtitle_id'] || settings['pricing.subtitle_id'] || settings['pricing.subtitle'] || t('pricing.subtitle'));

  return (
    <section
      id="pricing"
      className="py-20 md:py-28 bg-white min-h-screen flex flex-col justify-center relative overflow-hidden"
    >
      {style === 'mesh' && (
        <div
          className="absolute inset-0 z-0 opacity-[0.01] pointer-events-none select-none overflow-hidden"
          style={{
            backgroundImage:
              'radial-gradient(#000 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
      )}

      <div className="max-w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 w-full relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-50px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 gap-4"
        >
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-extrabold text-[#0A2472] tracking-tight leading-tight">
              {pricingTitle}
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-500 leading-relaxed font-sans font-medium">
              {pricingSubtitle}
            </p>
          </div>

          <button
            onClick={() => onScrollTo('pricing')}
            className="inline-flex items-center justify-center self-start md:self-end px-4 py-3 border border-[#0A2472] text-xs font-bold rounded-[10px] bg-[#EEF3FF] text-[#0A2472] hover:bg-[#DCE7FF] shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
          >
            {t('pricing.btnAll').replace(' →', '')}

            <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform duration-300 hover:translate-x-1" />
          </button>
        </motion.div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch"
        >
          {plans.slice(0, 4).map((plan: any, idx: number) => {
            const isBestValue = Boolean(plan.is_best_value);

            const theme = isBestValue
              ? themeStyles.bestValue
              : themeStyles.navy;

            const badgeStr = isEn
              ? (plan.badge_en || plan.badge || 'STARTER')
              : (plan.badge || plan.badge_en || 'STARTER');

            const planName = isEn
              ? (plan.name_en || plan.name || '')
              : (plan.name || plan.name_en || '');

            const planSubtitle = isEn
              ? (plan.subtitle_en || plan.subtitle || '')
              : (plan.subtitle || plan.subtitle_en || '');

            const priceVal = isEn
              ? (plan.price_en || plan.price || '')
              : (plan.price || plan.price_en || '');

            const unitVal = isEn
              ? (plan.unit_en || plan.unit || '')
              : (plan.unit || plan.unit_en || '');

            const btnTextStr = isEn
              ? (plan.btn_text_en || 'Choose Package')
              : (plan.btn_text_id || 'Pilih Paket');

            let bulletsList: string[] = [];
            const rawBullets = isEn && Array.isArray(plan.bullets_en) && plan.bullets_en.length > 0 
              ? plan.bullets_en 
              : plan.bullets;

            if (Array.isArray(rawBullets)) {
              bulletsList = rawBullets;
            } else if (typeof rawBullets === 'string' && rawBullets.trim()) {
              try {
                const parsed = JSON.parse(rawBullets);
                if (Array.isArray(parsed)) bulletsList = parsed;
                else bulletsList = rawBullets.split('\n').filter(Boolean);
              } catch {
                bulletsList = rawBullets.split('\n').filter(Boolean);
              }
            }

            const itemsToRender = bulletsList.length > 0
              ? bulletsList
              : (planSubtitle ? [planSubtitle] : []);

            const showSubtitleAbove = bulletsList.length > 0 && Boolean(planSubtitle);

            return (
              <motion.div
                key={plan.id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: '-50px' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: 'easeOut',
                }}
                whileHover={
                  isBestValue
                    ? {
                      y: -6,
                      scale: 1.015,
                      boxShadow:
                        '0 20px 35px -5px rgba(10,36,114,.30)',
                    }
                    : {
                      y: -5,
                      scale: 1.015,
                      boxShadow:
                        '0 15px 30px -5px rgba(10,36,114,.12)',
                    }
                }
                className={
                  isBestValue
                    ? "bg-gradient-to-b from-[#0A2472] via-[#0E2F8D] to-[#081B57] text-white rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-xl relative z-10 border-2 border-blue-400/60 h-full hover:z-20 overflow-hidden group"
                    : "bg-white text-[#0A2472] rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-sm border border-slate-200/90 relative h-full hover:shadow-xl hover:border-[#0A2472]/30 hover:z-20 group"
                }
              >
                {/* Visual Accent/Glow inside Best Value card */}
                {isBestValue && (
                  <>
                    <div className="absolute -top-16 -right-16 w-44 h-44 bg-blue-400/20 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-400/35 transition-all duration-500" />
                    <div className="absolute top-3.5 right-3.5 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm z-20">
                      {badgeStr}
                    </div>
                  </>
                )}

                {/* Price Display */}
                <div className="text-center mt-1 mb-2">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] uppercase font-extrabold tracking-widest mb-1.5 ${isBestValue ? 'bg-white/10 text-white/80' : 'bg-blue-50 text-blue-700'}`}>
                    {isEn ? 'STARTING FROM' : 'MULAI DARI'}
                  </span>
                  <div className="flex items-baseline justify-center mt-1 gap-1 flex-wrap">
                    {(() => {
                      const priceText = priceVal || '';
                      const slashIdx = priceText.indexOf('/');
                      if (slashIdx === -1) {
                        return (
                          <span className={`text-2xl sm:text-3xl font-sans font-black tracking-tight ${isBestValue ? 'text-white' : 'text-[#0A2472]'}`}>
                            {priceText}
                          </span>
                        );
                      }
                      const amount = priceText.slice(0, slashIdx).trim();
                      const unit = priceText.slice(slashIdx).trim();
                      return (
                        <>
                          <span className={`text-2xl sm:text-3xl font-sans font-black tracking-tight ${isBestValue ? 'text-white' : 'text-[#0A2472]'}`}>
                            {amount}
                          </span>
                          <span className={`text-[11px] font-semibold ml-0.5 ${isBestValue ? 'text-white/75' : 'text-slate-400'}`}>
                            {unit}
                          </span>
                        </>
                      );
                    })()}
                  </div>
                </div>

                {/* Title */}
                <div className="text-center mb-4">
                  <h3 className={`text-sm sm:text-base font-sans font-extrabold tracking-tight leading-snug ${isBestValue ? 'text-white' : 'text-[#0A2472]'}`}>
                    {planName}
                  </h3>
                  {showSubtitleAbove && (
                    <p className={`mt-1 text-xs font-medium leading-relaxed ${isBestValue ? 'text-white/80' : 'text-slate-500'}`}>
                      {planSubtitle}
                    </p>
                  )}
                </div>

                {/* Main Action Button */}
                <a
                  href={
                    plan.link === 'contact' || !plan.link
                      ? (settings?.['cta_whatsapp_url'] || 'https://api.whatsapp.com/send/?phone=6282337576338&text&type=phone_number&app_absent=0')
                      : (plan.link.startsWith('#') || plan.link.startsWith('/') ? plan.link : `https://${plan.link}`)
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full py-2.5 px-4 rounded-xl text-xs font-extrabold tracking-wide text-center transition-all duration-300 cursor-pointer shadow-md ${
                    isBestValue
                      ? 'bg-white text-[#0A2472] hover:bg-blue-50 hover:shadow-lg active:scale-[0.98]'
                      : 'bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white hover:from-[#1D4ED8] hover:to-[#1E40AF] hover:shadow-lg shadow-blue-500/20 active:scale-[0.98]'
                  }`}
                >
                  {btnTextStr}
                </a>

                {/* Divider & Feature list */}
                {itemsToRender.length > 0 && (
                  <ul className={`mt-4 pt-4 border-t space-y-2 text-left flex-1 ${isBestValue ? 'border-white/15' : 'border-slate-100'}`}>
                    {itemsToRender.map((bullet: string, bulletIdx: number) => (
                      <li key={bulletIdx} className="flex items-start text-xs font-medium leading-relaxed">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mr-2 mt-0.5 ${isBestValue ? 'bg-white/15 text-blue-200' : 'bg-blue-50 text-[#2563EB]'}`}>
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span className={isBestValue ? 'text-white/90' : 'text-slate-600'}>
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
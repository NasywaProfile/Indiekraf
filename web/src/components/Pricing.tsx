import React from 'react';
import { readList } from '../content';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import PlanCard from './PlanCard';
import { useTheme } from '../context/ThemeContext';
import SiteLink from './SiteLink';
import { useLanguage } from '../context/LanguageContext';


interface PricingProps {
  onScrollTo: (id: string) => void;
}

export default function Pricing({ onScrollTo }: PricingProps) {
  const { style } = useTheme();
  const { t, language, settings } = useLanguage();
  const isEn = (language || '').toLowerCase().startsWith('en');

  const plans = readList(settings, 'home_pricing_plans').slice(0, 4);

  const pricingTitle = isEn
    ? (settings['pricing_hero_title_en'] || settings['pricing.badge_en'] || 'Transparent Pricelist for Your Growth')
    : (settings['pricing_hero_title_id'] || settings['pricing.badge_id'] || settings['pricing.badge'] || t('pricing.badge'));

  const pricingSubtitle = isEn
    ? (settings['pricing_hero_subtitle_en'] || settings['pricing.subtitle_en'] || 'Select the ideal package according to your business scale and digital growth target.')
    : (settings['pricing_hero_subtitle_id'] || settings['pricing.subtitle_id'] || settings['pricing.subtitle'] || t('pricing.subtitle'));

  return (
    <section
      id="pricing"
      className="scroll-mt-12 py-12 md:py-16 bg-tint flex flex-col justify-center relative overflow-hidden"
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-50px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 gap-4"
        >
          <div className="max-w-xl">
            <h2 className="text-section font-sans font-extrabold text-[#0A2472] tracking-tight leading-tight">
              {pricingTitle}
            </h2>

            <p className="mt-3 text-sm text-slate-600 leading-relaxed font-sans">
              {pricingSubtitle}
            </p>
          </div>

          <SiteLink
            to={'pricing'}
            onNavigate={() => onScrollTo('pricing')}
            className="site-btn site-btn-alt self-start md:self-end"
          >
            {t('pricing.btnAll').replace(' →', '')}

            <ArrowRight className="w-4 h-4" />
          </SiteLink>
        </motion.div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {plans.slice(0, 4).map((plan: any, idx: number) => {
            const isBestValue = Boolean(plan.is_best_value);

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
              <PlanCard
                key={plan.id || idx}
                id={plan.id || idx}
                index={idx}
                isEn={isEn}
                name={planName}
                subtitle={showSubtitleAbove ? planSubtitle : ''}
                price={priceVal}
                bullets={itemsToRender}
                badge={badgeStr}
                highlighted={isBestValue}
                buttonText={btnTextStr}
                href={
                  plan.link === 'contact' || !plan.link
                    ? (settings?.['cta_whatsapp_url'] || 'https://api.whatsapp.com/send/?phone=6282337576338&text&type=phone_number&app_absent=0')
                    : (/^(#|\/|https?:)/.test(plan.link) ? plan.link : `https://${plan.link}`)
                }
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
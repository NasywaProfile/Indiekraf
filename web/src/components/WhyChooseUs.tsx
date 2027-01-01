import React from 'react';
import { LayoutGrid, LineChart, Users2, Milestone, Heart, Tag } from 'lucide-react';
import { featuresData } from '../data';
import { motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const iconMap: Record<string, React.ComponentType<any>> = {
  LayoutGrid,
  LineChart,
  Users2,
  Milestone,
  Heart,
  Tag,
};

const keyMap: Record<string, string> = {
  'integrated': 'integrated',
  'data-driven': 'datadriven',
  'professional-team': 'team',
  'proven-track': 'track',
  'partner': 'partner',
  'transparent-pricing': 'pricing',
};

export default function WhyChooseUs() {
  const { style } = useTheme();
  const { t, language, settings } = useLanguage();
  const isEn = (language || '').toLowerCase().startsWith('en');

  const whyTitle = isEn
    ? (settings['why.title_en'] || settings['why_hero_title_en'] || 'Why Choose Indiekraf?')
    : (settings['why.title_id'] || settings['why.title'] || settings['why_hero_title_id'] || t('why.title'));

  const whySubtitle = isEn
    ? (settings['why.subtitle_en'] || settings['why_hero_subtitle_en'] || 'Collaborative partner understanding business needs and delivering measurable digital solutions')
    : (settings['why.subtitle_id'] || settings['why.subtitle'] || settings['why_hero_subtitle_id'] || 'Partner kolaboratif yang memahami kebutuhan bisnis dan menghasilkan solusi digital yang terukur');

  return (
    <section id="why" className="py-12 md:py-16 bg-white relative overflow-hidden">
      
      {/* Background graphic elements */}
      {style === 'mesh' && (
        <div className="absolute inset-0 z-0 opacity-[0.015] pointer-events-none select-none overflow-hidden" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      )}
      {style === 'glow' && (
        <div className="absolute inset-y-0 right-0 w-1/3 bg-radial from-blue-50/20 to-transparent pointer-events-none" />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-8 md:mb-10" id="why-header">
          <h2 className="text-section font-sans font-extrabold text-[#0A2472] tracking-tight leading-tight text-balance">
            {whyTitle}
          </h2>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            {whySubtitle}
          </p>
        </div>

        {/* Feature Bento-like Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8" id="why-grid">
          {featuresData.map((feature, idx) => {
            const IconComponent = iconMap[feature.iconName] || LayoutGrid;
            const translationId = keyMap[feature.id] || 'integrated';

            const titleKey = `why.feat.${translationId}.title`;
            const descKey = `why.feat.${translationId}.desc`;

            const featTitle = isEn
              ? (settings[`${titleKey}_en`] || settings[titleKey] || t(titleKey))
              : (settings[`${titleKey}_id`] || settings[titleKey] || t(titleKey));

            const featDesc = isEn
              ? (settings[`${descKey}_en`] || settings[descKey] || t(descKey))
              : (settings[`${descKey}_id`] || settings[descKey] || t(descKey));

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: "easeOut" }}
                className="flex items-start gap-4 border-t border-[#0A2472]/15 pt-5"
                id={`why-card-${feature.id}`}
              >
                <div className="site-icon">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sub font-sans font-bold text-[#0A2472] leading-snug">
                    {featTitle}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {featDesc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

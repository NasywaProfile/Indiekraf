import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Target, ShieldCheck, Cpu, Zap, Presentation, Award, Sparkles, CheckCircle2, Star, Layers, Tag } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

const iconMap: Record<string, any> = {
  Target,
  ShieldCheck,
  Cpu,
  Zap,
  Award,
  Presentation,
  Sparkles,
  CheckCircle2,
  Star,
  Layers,
  Tag
};

export default function About() {
  const { style, accent } = useTheme();
  const { t, settings, language } = useLanguage();

  const aboutImages = useMemo(() => {
    if (settings.about_photos_list) {
      try {
        const parsed = JSON.parse(settings.about_photos_list);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {}
    }
    if (settings.about_image) return [settings.about_image];
    return ["/gambar.jpg"];
  }, [settings.about_photos_list, settings.about_image]);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % aboutImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [aboutImages.length]);

  const pills = useMemo(() => {
    const rawPills = settings.about_pills_list || settings['about_pills_list'];
    
    const indonesianToEnglishMap: Record<string, string> = {
      'solusi terintegrasi': 'Integrated Solutions',
      'branding & identitas': 'Branding & Identity',
      'branding & identity': 'Branding & Identity',
      'pendekatan berbasis data': 'Data-Driven Approach',
      'rekam jejak terbukti': 'Proven Track Record',
      'rekam jejak teruji': 'Proven Track Record',
    };

    if (rawPills) {
      try {
        const parsed = JSON.parse(rawPills);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const defaultEnMap: Record<string, string> = {
            integrated: 'Integrated Solutions',
            branding: 'Branding & Identity',
            datadriven: 'Data-Driven Approach',
            trackrecord: 'Proven Track Record',
          };
          const defaultEnList = ['Integrated Solutions', 'Branding & Identity', 'Data-Driven Approach', 'Proven Track Record'];

          const isEn = (language || '').toLowerCase().startsWith('en');

          return parsed.map((item: any, idx: number) => {
            const IconComp = (LucideIcons as any)[item.iconName] || iconMap[item.iconName] || Target;
            const rawLabelEn = (item.labelEn || item.label_en || '').trim();
            const rawLabelId = (item.labelId || item.label_id || item.label || '').trim();
            const translatedFromId = indonesianToEnglishMap[rawLabelId.toLowerCase()];
            const fallbackEn = translatedFromId || defaultEnMap[item.id] || defaultEnList[idx] || rawLabelId;

            const labelStr = isEn
              ? (rawLabelEn || fallbackEn)
              : (rawLabelId || rawLabelEn);

            return {
              label: labelStr,
              icon: IconComp,
              color: "bg-[#0A2472]/5 text-[#0A2472] border-[#0A2472]/15"
            };
          });
        }
      } catch (e) {}
    }

    const isEn = (language || '').toLowerCase().startsWith('en');

    return [
      {
        label: isEn ? 'Integrated Solutions' : 'Solusi Terintegrasi',
        icon: Target,
        color: "bg-[#0A2472]/5 text-[#0A2472] border-[#0A2472]/15",
      },
      {
        label: isEn ? 'Branding & Identity' : 'Branding & Identitas',
        icon: ShieldCheck,
        color: "bg-[#0A2472]/5 text-[#0A2472] border-[#0A2472]/15",
      },
      {
        label: isEn ? 'Data-Driven Approach' : 'Pendekatan Berbasis Data',
        icon: Cpu,
        color: "bg-[#0A2472]/5 text-[#0A2472] border-[#0A2472]/15",
      },
      {
        label: isEn ? 'Proven Track Record' : 'Rekam Jejak Teruji',
        icon: Zap,
        color: "bg-[#0A2472]/5 text-[#0A2472] border-[#0A2472]/15",
      },
    ];
  }, [settings.about_pills_list, settings, language]);

  // Accent mappings for highlights and badges
  const textAccents = {
    blue: "text-[#0A2472]",
    indigo: "text-[#0A2472]",
    emerald: "text-emerald-600",
    amber: "text-amber-500",
  };

  const badgeAccents = {
    blue: "bg-[#0A2472]/5 border-[#0A2472]/15 text-[#0A2472]",
    indigo: "bg-[#0A2472]/5 border-[#0A2472]/15 text-[#0A2472]",
    emerald: "bg-emerald-50 border-emerald-100 text-emerald-700",
    amber: "bg-amber-50 border-amber-100 text-amber-700",
  };

  const aboutBadge = language === 'id'
    ? (settings['about_tagline_id'] || settings['about_tagline'] || settings['about_badge_id'] || 'TENTANG INDIEKRAF')
    : (settings['about_tagline_en'] || settings['about_badge_en'] || 'ABOUT INDIEKRAF');

  const aboutTitle = language === 'id'
    ? (settings['about_title_id'] || settings['about_title'] || t('about.title'))
    : (settings['about_title_en'] || "Empowering Indonesia's Creative Ecosystem to the World Stage");

  const aboutDesc1 = language === 'id'
    ? (settings['about_description_id'] || settings['about_description'] || t('about.content1'))
    : (settings['about_description_en'] || "Indiekraf is a creative & digital agency present since 2018 in Malang — helping Indonesian businesses, institutions, and brands grow sustainably in the digital era.");

  return (
    <section
      id="about"
      className="py-20 lg:py-0 bg-[#EEF3FF] relative overflow-hidden min-h-screen flex items-center"
    >
      {/* Background Ornaments based on style */}
      {style === "mesh" && (
        <div
          className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none select-none overflow-hidden"
          style={{
            backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      )}
      {style === "glow" && (
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <div className="absolute top-[20%] right-[-10%] w-80 h-80 bg-emerald-400/5 rounded-full blur-3xl" />
        </div>
      )}

      <div className="max-w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Text Column */}
          <div
            className="flex flex-col justify-center space-y-6 text-left items-start"
            id="about-text-container"
          >
            {/* Tagline / Badge */}
            <span className="text-xs font-mono font-bold tracking-widest text-[#0A2472] uppercase px-3 py-1 bg-white border border-[#0A2472]/15 rounded-full">
              {aboutBadge}
            </span>

            {/* Headline */}
            <h2
              className="text-xl sm:text-2xl md:text-3xl font-sans font-extrabold text-[#0A2472] tracking-tight leading-tight max-w-xl"
              id="about-title"
            >
              {aboutTitle}
            </h2>

            {/* Descriptions */}
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans font-normal max-w-xl" id="about-description">
              {aboutDesc1}
            </p>

            {/* Pills/Tags list */}
            <div
              className="pt-2 flex flex-wrap justify-start gap-2.5 max-w-xl"
              id="about-pills"
            >
              {pills.map((pill, i) => {
                const Icon = pill.icon;
                return (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className={`inline-flex items-center px-5 py-2.5 rounded-[10px] border font-bold text-[11px] sm:text-xs transition-all duration-300 ${pill.color} shadow-sm`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    <span className="uppercase tracking-widest">
                      {pill.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Image Column */}
          <div className="flex justify-center lg:justify-end lg:items-center h-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              className="relative w-full max-w-xl aspect-[5/4] lg:aspect-[4/3] group"
            >
              <div className="absolute inset-0 bg-[#0A2472]/10 rounded-[10px] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative h-full w-full overflow-hidden rounded-[10px] border-[10px] border-white shadow-2xl bg-slate-100">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    src={aboutImages[currentImageIndex]}
                    alt="Indiekraf Creative Collaboration"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0A2472]/30 to-transparent mix-blend-overlay pointer-events-none" />
              </div>

              {/* Decorative Element */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#38BDF8] rounded-full blur-[100px] opacity-20 pointer-events-none" />
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#0A2472] rounded-full blur-[100px] opacity-15 pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

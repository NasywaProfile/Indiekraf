import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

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
    if (aboutImages.length < 2) return;
    // Muat semua foto lebih dulu supaya bingkai tidak kosong saat berganti.
    aboutImages.forEach((src: string) => {
      new Image().src = src;
    });
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % aboutImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [aboutImages.length]);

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

  // Teks panjang dibagi dua paragraf supaya enak dibaca; isi dari CMS tidak berubah.
  const aboutParagraphs = useMemo(() => {
    const text = String(aboutDesc1 || '').trim();
    const lines = text.split(/\n+/).map(line => line.trim()).filter(Boolean);
    if (lines.length > 1 || text.length < 320) return lines;
    const sentences = text.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) || [text];
    if (sentences.length < 2 || sentences.join('').length !== text.length) return [text];
    let split = 1;
    for (let i = 1; i < sentences.length; i++) {
      const gap = (n: number) => Math.abs(sentences.slice(0, n).join('').length - text.length / 2);
      if (gap(i) < gap(split)) split = i;
    }
    return [sentences.slice(0, split).join('').trim(), sentences.slice(split).join('').trim()];
  }, [aboutDesc1]);

  return (
    <section
      id="about"
      className="py-12 md:py-16 bg-tint relative overflow-hidden"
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">
          {/* Left Text Column */}
          <div
            className="flex flex-col justify-center space-y-3 text-left items-start"
            id="about-text-container"
          >
            {/* Tagline / Badge */}
            <span className="site-eyebrow">
              {aboutBadge}
            </span>

            {/* Headline */}
            <h2
              className="text-section font-sans font-extrabold text-[#0A2472] tracking-tight leading-tight max-w-xl"
              id="about-title"
            >
              {aboutTitle}
            </h2>

            {/* Descriptions */}
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed font-sans" id="about-description">
              {aboutParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

          </div>

          {/* Right Image Column */}
          <div className="h-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full group"
            >
              <div className="absolute inset-0 bg-[#0A2472]/10 rounded-box blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="site-card relative h-full w-full overflow-hidden">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={currentImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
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

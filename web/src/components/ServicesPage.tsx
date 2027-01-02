import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Layers } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { readList } from "../content";
import { siteIcon } from "../icons";
import PageHeader from "./PageHeader";

interface ServicesPageProps {
  onBackToHome: () => void;
  onScrollToContact: () => void;
}

function ServiceSection({ service, lang }: { key?: React.Key; service: any; lang: "id" | "en" }) {
  const ref = useRef<HTMLElement>(null);
  const Icon = siteIcon(service.icon, Layers);
  const bullets = (card: any): string[] => (lang === "id" ? card.list : card.list_en) ?? [];
  const title = (item: any) => (lang === "id" ? item.title : item.title_en);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section ref={ref} id={`layanan-${service.id}`} className="pt-4 first:pt-0 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 "
      >
        {/* Left Header Sidebar */}
        <div className="lg:col-span-4 flex flex-col justify-start lg:sticky lg:top-32 self-start lg:pr-10 xl:pr-16">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div
                className="site-icon"
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="site-eyebrow">
                  {service[`tagline_${lang}`]}
                </p>
                <p className="text-xs text-slate-600">
                  {service[`subtitle_${lang}`]}
                </p>
              </div>
            </div>
            <h2 className="text-section font-display font-extrabold text-[#0A2472] tracking-tight">
              {title(service)}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {service[`description_${lang}`]}
            </p>
          </div>
        </div>
        {/* Right Content Grid */}
        <div className="lg:col-span-8 lg:pl-10 xl:pl-16 relative">
          {/* Static Background Line */}
          <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-slate-200/80" />

          {/* Animated Scroll Line */}
          <motion.div
            className="hidden lg:block absolute left-0 top-0 bottom-0 w-[3px] -ml-[1px] bg-[#0A2472] rounded-full origin-top"
            style={{ scaleY }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {service.cards.map((card: any, cardIdx: number) => (
              <motion.div
                key={cardIdx}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: cardIdx * 0.1,
                  ease: "easeOut",
                }}
                className="site-card p-6 h-full sm:last:odd:col-span-2"
              >
                <div className="space-y-2">
                  <h3 className="font-sans font-bold text-sub text-[#0A2472] leading-snug">
                    {title(card)}
                  </h3>
                  {card[`description_${lang}`] && (
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {card[`description_${lang}`]}
                    </p>
                  )}
                  {bullets(card).length > 0 && (
                    <ul className="space-y-1.5 pt-1 text-sm text-slate-600">
                      {bullets(card).map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-[7px]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default function ServicesPage(_props: ServicesPageProps) {
  const { language, settings } = useLanguage();
  const lang = language === "id" ? "id" : "en";
  const services = readList(settings, "services_pillars_list");

  return (
    <div className="w-full bg-white relative">
      {/* 1. Judul halaman dan kartu menuju tiap layanan */}
      <PageHeader
        badge={settings[`services_hero_badge_${lang}`]}
        title={settings[`services_hero_title_${lang}`]}
        highlight={settings[`services_hero_titleHighlight_${lang}`]}
        subtitle={settings[`services_hero_subtitle_${lang}`]}
      >
        <div className="mt-2 grid w-full max-w-5xl grid-cols-2 gap-3 sm:gap-4 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
        {services.map((service) => {
          const Icon = siteIcon(service.icon, Layers);
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => document.getElementById(`layanan-${service.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className="site-card flex cursor-pointer flex-col overflow-hidden text-left"
            >
              <img
                src={service.image_url || "/gambar.jpg"}
                alt=""
                referrerPolicy="no-referrer"
                className="h-24 w-full object-cover sm:h-32"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (!img.src.endsWith("/gambar.jpg")) img.src = "/gambar.jpg";
                }}
              />
              <span className="flex flex-1 items-center gap-2.5 p-3 text-sm font-bold text-[#0A2472] sm:p-4">
                <Icon className="h-5 w-5 shrink-0 text-blue-600" />
                {lang === "id" ? service.title : service.title_en}
              </span>
            </button>
          );
        })}
        </div>
      </PageHeader>

      {/* 2. Isi tiap layanan */}
      <div className="bg-tint">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12 md:space-y-16">
          {services.map((service) => (
            <ServiceSection key={service.id} service={service} lang={lang} />
          ))}
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import SiteLink from './SiteLink';
import { useLanguage } from '../context/LanguageContext';
import FeaturedPillars from './FeaturedPillars';
import { HeroHeading } from './PageHeader';

interface HeroProps {
  onScrollTo: (id: string) => void;
}

// Handcrafted SVG line-art icons that match the mockup perfectly:
const NetworkNodesIcon = () => (
  <svg viewBox="0 0 100 100" className="w-12 h-12 md:w-14 md:h-14 text-slate-700" fill="none" stroke="currentColor" strokeWidth="1.2">
    <circle cx="50" cy="50" r="14" strokeDasharray="3 3" />
    <circle cx="50" cy="50" r="8" fill="#3b82f6" fillOpacity="0.1" stroke="#3b82f6" strokeWidth="1.5" />
    <line x1="50" y1="22" x2="50" y2="36" strokeDasharray="2 2" />
    <line x1="22" y1="50" x2="36" y2="50" strokeDasharray="2 2" />
    <line x1="50" y1="64" x2="50" y2="78" strokeDasharray="2 2" />
    <line x1="64" y1="50" x2="78" y2="50" strokeDasharray="2 2" />
    <circle cx="50" cy="18" r="4.5" fill="white" />
    <circle cx="18" cy="50" r="4.5" fill="white" />
    <circle cx="50" cy="82" r="4.5" fill="white" />
    <circle cx="82" cy="50" r="4.5" fill="white" />
    <path d="M30 30 L40 40 M70 70 L60 60 M30 70 L40 60 M70 30 L60 40" strokeDasharray="2 2" />
    <circle cx="30" cy="30" r="2" fill="currentColor" />
    <circle cx="70" cy="70" r="2" fill="currentColor" />
  </svg>
);

const RocketCraneIcon = () => (
  <svg viewBox="0 0 100 100" className="w-10 h-10 md:w-11 md:h-11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      {/* Metallic gradient for the main body */}
      <linearGradient id="rocketBody3D" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#818cf8" />
        <stop offset="40%" stopColor="#4f46e5" />
        <stop offset="100%" stopColor="#312e81" />
      </linearGradient>
      {/* Wing left gradient */}
      <linearGradient id="rocketWingLeft" x1="20" y1="50" x2="50" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ec4899" />
        <stop offset="100%" stopColor="#be185d" />
      </linearGradient>
      {/* Wing right gradient */}
      <linearGradient id="rocketWingRight" x1="50" y1="50" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f472b6" />
        <stop offset="100%" stopColor="#be185d" />
      </linearGradient>
      {/* Fire gradient */}
      <linearGradient id="fire3D" x1="50" y1="65" x2="50" y2="95" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fbbf24" />
        <stop offset="50%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
      </linearGradient>
      <filter id="glow3D" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    
    {/* 3D Shadow Plate beneath the Rocket */}
    <ellipse cx="50" cy="85" rx="18" ry="6" fill="black" fillOpacity="0.12" filter="blur(1px)" />

    {/* Fire jet (layered 3D fire) */}
    <path d="M44 65 Q50 95 50 95 Q50 95 56 65 Z" fill="url(#fire3D)" filter="url(#glow3D)" />
    <path d="M47 65 Q50 85 50 85 Q50 85 53 65 Z" fill="#fff" opacity="0.8" />

    {/* Isometric/3D Rocket Fins / Wings (drawn behind body) */}
    {/* Left Fin with extrusion/depth */}
    <path d="M30 65 L44 55 L44 65 Z" fill="#4338ca" />
    <path d="M26 68 L44 55 L30 65 Z" fill="url(#rocketWingLeft)" />
    
    {/* Right Fin with extrusion/depth */}
    <path d="M70 65 L56 55 L56 65 Z" fill="#1e1b4b" />
    <path d="M74 68 L56 55 L70 65 Z" fill="url(#rocketWingRight)" />

    {/* Main 3D Rocket Body */}
    {/* Back/shadow side */}
    <path d="M50 12 C40 25 40 55 42 66 L50 66 Z" fill="#312e81" />
    {/* Front/light side */}
    <path d="M50 12 C60 25 60 55 58 66 L50 66 Z" fill="url(#rocketBody3D)" />

    {/* Nose cone 3D detail */}
    <path d="M50 12 C45 18 43 25 43 28 L50 28 Z" fill="#db2777" />
    <path d="M50 12 C55 18 57 25 57 28 L50 28 Z" fill="#f472b6" />

    {/* 3D Port Hole (Glass bubble with shine) */}
    <circle cx="50" cy="40" r="7" fill="#1e1b4b" />
    <circle cx="50" cy="40" r="6" fill="#38bdf8" />
    <path d="M47 37 A 4 4 0 0 1 53 37" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
  </svg>
);

const BulbGearIcon = () => (
  <svg viewBox="0 0 100 100" className="w-10 h-10 md:w-11 md:h-11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      {/* Gold gradient for 3D bulb glass */}
      <radialGradient id="bulbGlass3D" cx="45%" cy="40%" r="55%" fx="45%" fy="40%">
        <stop offset="0%" stopColor="#fff" />
        <stop offset="35%" stopColor="#fbbf24" />
        <stop offset="85%" stopColor="#d97706" />
        <stop offset="100%" stopColor="#78350f" />
      </radialGradient>
      {/* Metallic gradient for the base */}
      <linearGradient id="bulbBase3D" x1="40" y1="65" x2="60" y2="85" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#94a3b8" />
        <stop offset="50%" stopColor="#64748b" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
      {/* Glow filter */}
      <filter id="bulbGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    {/* 3D Shadow Plate */}
    <ellipse cx="50" cy="88" rx="14" ry="4" fill="black" fillOpacity="0.1" filter="blur(1px)" />

    {/* Outer glowing energy rings/rays behind */}
    <circle cx="50" cy="42" r="32" stroke="#fef08a" strokeWidth="1.5" strokeDasharray="4 8" opacity="0.7" filter="url(#bulbGlow)" />

    {/* Metallic 3D base of bulb */}
    {/* Extruded layers of screw thread */}
    <rect x="42" y="65" width="16" height="5" rx="2" fill="url(#bulbBase3D)" />
    <rect x="44" y="70" width="12" height="4" rx="2" fill="#475569" />
    <rect x="42" y="74" width="16" height="5" rx="2" fill="url(#bulbBase3D)" />
    <path d="M46 79 L54 79 L52 83 L48 83 Z" fill="#1e293b" />

    {/* Bulb Glass Body with 3D gradient shading */}
    <path d="M50 16 
             C32 16, 28 36, 32 48 
             C34 54, 42 59, 42 65 
             L58 65 
             C58 59, 66 54, 68 48 
             C72 36, 68 16, 50 16 Z" 
          fill="url(#bulbGlass3D)" 
          stroke="#b45309" 
          strokeWidth="1.5"
          filter="url(#bulbGlow)" />

    {/* Internal 3D Filament - Glowing Gear */}
    <circle cx="50" cy="40" r="9" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="1.2" />
    <circle cx="50" cy="40" r="5" fill="#34d399" />
    {/* Small teeth of the gear */}
    <path d="M50 28 L50 32 M50 48 L50 52 M38 40 L42 40 M58 40 L62 40 M42 32 L45 35 M58 48 L55 45 M42 48 L45 45 M58 32 L55 35" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="50" cy="40" r="2" fill="#fff" />

    {/* 3D Highlight sheen on bulb glass */}
    <path d="M36 32 C34 38, 36 44, 38 46" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
  </svg>
);

// Ikon empat layanan di kiri-kanan judul: Insight dan Media di kiri, Academy dan Studio di kanan.
const HERO_SIDES = [
  {
    name: 'left',
    icons: [
      { key: 'insight', path: 'M4 20V10M10 20V4M16 20v-7M22 20H2' },
      { key: 'media', path: 'M3 11v3l11 4V6L3 10zM14 8c3 0 5 1.600 5 4s-2 4-5 4M6 15l1 5h3l-1-4' },
    ],
  },
  {
    name: 'right',
    icons: [
      { key: 'academy', path: 'M12 4 2 9l10 5 10-5zM6 11v5c3 3 9 3 12 0v-5M22 9v6' },
      { key: 'studio', path: 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4' },
    ],
  },
] as const;

export default function Hero({ onScrollTo }: HeroProps) {
  const { style } = useTheme();
  const { t, language, settings } = useLanguage();

  const heroBadge = language === 'id'
    ? (settings['hero_badge_id'] || settings['hero.badge_id'] || settings['hero_badge'] || t('hero.badge'))
    : (settings['hero_badge_en'] || settings['hero.badge_en'] || 'INDIEKRAF MEDIA & CREATIVE');

  const heroTitle = language === 'id'
    ? (settings['hero_title_id'] || settings['hero.title_id'] || settings['hero_title'] || t('hero.title'))
    : (settings['hero_title_en'] || settings['hero.title_en'] || 'Creative Collaboration to Grow Your Business');

  const heroSubtitle = language === 'id'
    ? (settings['hero_subtitle_id'] || settings['hero.subtitle_id'] || settings['hero_subtitle'] || t('hero.subtitle'))
    : (settings['hero_subtitle_en'] || settings['hero.subtitle_en'] || 'Indiekraf is here to help economic & creative industry growth in Indonesia through integrated media, project-based creative agency, research, and professional training.');

  const heroBtnPrimary = language === 'id'
    ? (settings['hero_cta_primary_id'] || settings['hero_cta_primary'] || t('hero.btnPrimary'))
    : (settings['hero_cta_primary_en'] || 'Explore Services');

  const heroBtnSecondary = language === 'id'
    ? (settings['hero_cta_secondary_id'] || settings['hero_cta_secondary'] || t('hero.btnSecondary'))
    : (settings['hero_cta_secondary_en'] || 'About Us');

  return (
    <section 
      id="home" 
      // Elite single page section matching user design requirements with optimized heights and paddings
      className="relative pt-6 pb-10 lg:pt-6 lg:pb-12 lg:min-h-[min(calc(100vh-80px),620px)] flex flex-col justify-between items-center overflow-hidden site-hero"
    >
      {/* Background Ornament Handler */}
      {style === 'dots' && (
        <div className="absolute inset-0 z-0 opacity-15 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <svg
            className="w-full max-w-5xl h-auto"
            viewBox="0 0 1000 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M50 180 C80 180, 100 200, 150 190 S200 170, 250 185 S300 210, 350 200 S400 160, 480 180 S550 220, 620 200 S700 170, 780 190 S850 220, 950 200"
              stroke="rgba(24, 43, 138, 0.2)"
              strokeWidth="3"
              strokeDasharray="6 6"
            />
            <path
              d="M80 230 C120 220, 180 240, 220 225 S280 190, 340 210 S420 250, 500 230 S600 190, 700 215 S800 240, 900 220"
              stroke="rgba(54, 78, 183, 0.12)"
              strokeWidth="2"
            />
            <circle cx="150" cy="190" r="4" fill="#182b8a" />
            <circle cx="340" cy="210" r="5" fill="#364eb7" />
            <circle cx="500" cy="230" r="4" fill="#10b981" />
            <circle cx="700" cy="215" r="4" fill="#f59e0b" />
            <circle cx="850" cy="220" r="6" fill="#ec4899" />
          </svg>
        </div>
      )}

      {style === 'mesh' && (
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none select-none overflow-hidden" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      )}

      {/* Area judul. Ikon layanan diletakkan di kiri-kanannya dan disembunyikan di bawah 1200px supaya tidak menutupi judul. */}
      <div className="relative w-full flex-1 flex flex-col">
      {style !== 'clean' && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden min-[1200px]:block">
          {HERO_SIDES.map(side => (
            <div key={side.name} className={`absolute top-1/2 h-[220px] w-[230px] -mt-[110px] ${side.name === 'left' ? 'left-[max(0px,calc(50%-634px))]' : 'right-[max(0px,calc(50%-634px))]'}`}>
              {side.icons.map((icon, i) => (
                <span
                  key={icon.key}
                  id={`hero-icon-${icon.key}`}
                  className={`absolute grid h-[68px] w-[68px] place-items-center site-card ${i === 0 ? `top-[14px] ${side.name === 'left' ? 'left-5' : 'right-5'}` : `bottom-[14px] ${side.name === 'left' ? 'left-24' : 'right-24'}`}`}
                >
                  <svg viewBox="0 0 24 24" className="w-[30px]" fill="none" stroke="#0A2472" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d={icon.path} />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      )}

      <div className="flex-1 flex flex-col justify-center pt-6 pb-2">
        <HeroHeading badge={heroBadge} title={heroTitle} subtitle={heroSubtitle}>
          <SiteLink
            to={settings['hero_cta_primary_link'] || 'services'}
            onNavigate={() => onScrollTo(settings['hero_cta_primary_link'] || 'services')}
            className="site-btn whitespace-nowrap"
            id="hero-cta-primary"
          >
            {heroBtnPrimary}
            <ArrowRight className="w-4 h-4" />
          </SiteLink>
          <SiteLink
            to={settings['hero_cta_secondary_link'] || 'about'}
            onNavigate={() => onScrollTo(settings['hero_cta_secondary_link'] || 'about')}
            className="site-btn site-btn-alt whitespace-nowrap"
            id="hero-cta-secondary"
          >
            {heroBtnSecondary}
          </SiteLink>
        </HeroHeading>
      </div>
      </div>

      {/* FeaturedPillars infinite marquee embedded directly inside the Hero container at bottom */}
      <div className="relative z-30 w-full mt-6 sm:mt-8 lg:mt-10">
        <FeaturedPillars />
      </div>

      {/* Hero Bottom Curved Divider */}
      <div className="absolute bottom-0 inset-x-0 h-10 bg-linear-to-t from-white to-transparent pointer-events-none"></div>
    </section>
  );
}

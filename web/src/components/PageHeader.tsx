import React from 'react';
import { motion } from 'motion/react';

interface HeroHeadingProps {
  badge: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  children?: React.ReactNode;
  /** Tulisan putih untuk hero berlatar biru tua. */
  dark?: boolean;
}

// Satu desain judul untuk semua halaman, termasuk Beranda: label, judul, keterangan, lalu tombol atau pencarian.
export function HeroHeading({ badge, title, highlight, subtitle, children, dark }: HeroHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center px-4 sm:px-6 lg:px-8 text-center"
    >
      <p className="site-badge">{badge}</p>
      <h1 className={`mt-4 max-w-3xl text-page font-extrabold tracking-tight text-balance ${dark ? 'text-white' : 'text-[#0A2472]'}`}>
        {title}{' '}
        {highlight && <span className="block">{highlight}</span>}
      </h1>
      {subtitle && <p className={`mt-3 max-w-2xl text-sm leading-relaxed text-pretty ${dark ? 'text-blue-100' : 'text-slate-600'}`}>{subtitle}</p>}
      {children && <div className="mt-6 flex w-full flex-wrap items-center justify-center gap-2">{children}</div>}
    </motion.div>
  );
}

interface PageHeaderProps extends HeroHeadingProps {
  /** Isi selebar halaman di bawah judul, menempel ke tepi bawah hero. */
  below?: React.ReactNode;
}

export default function PageHeader({ below, ...heading }: PageHeaderProps) {
  return (
    <header className={`w-full pt-12 md:pt-16 ${below ? '' : 'pb-12 md:pb-16'} ${heading.dark ? 'site-hero-dark' : 'site-hero'}`}>
      <HeroHeading {...heading} />
      {below}
    </header>
  );
}

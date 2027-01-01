import React from 'react';
import { motion } from 'motion/react';

interface HeroHeadingProps {
  badge: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  children?: React.ReactNode;
}

// Satu desain judul untuk semua halaman, termasuk Beranda: label, judul, keterangan, lalu tombol atau pencarian.
export function HeroHeading({ badge, title, highlight, subtitle, children }: HeroHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center px-4 sm:px-6 lg:px-8 text-center"
    >
      <p className="site-badge">{badge}</p>
      <h1 className="mt-4 max-w-3xl text-page font-extrabold tracking-tight text-[#0A2472] text-balance">
        {title}{' '}
        {highlight && <span className="block">{highlight}</span>}
      </h1>
      {subtitle && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 text-pretty">{subtitle}</p>}
      {children && <div className="mt-6 flex w-full flex-wrap items-center justify-center gap-2">{children}</div>}
    </motion.div>
  );
}

export default function PageHeader(props: HeroHeadingProps) {
  return (
    <header className="site-hero w-full py-12 md:py-16">
      <HeroHeading {...props} />
    </header>
  );
}

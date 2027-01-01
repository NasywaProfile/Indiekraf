import React from 'react';
import { hrefFor } from '../routes';

interface SiteLinkProps {
  key?: React.Key;
  to?: string;
  href?: string;
  onNavigate: () => void;
  className?: string;
  id?: string;
  'aria-label'?: string;
  children?: React.ReactNode;
}

/** Tautan sungguhan (bisa dirayapi dan dibuka di tab baru), berpindah halaman tanpa muat ulang. */
export default function SiteLink({ to, href, onNavigate, ...rest }: SiteLinkProps) {
  return (
    <a
      {...rest}
      href={href ?? hrefFor(to ?? 'home')}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        onNavigate();
      }}
    />
  );
}

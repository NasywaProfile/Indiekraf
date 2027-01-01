import type { Settings } from './content';

/**
 * Pratinjau langsung di CMS. Halaman website dibuka di dalam CMS, lalu menerima isi kolom
 * yang sedang diketik (belum disimpan). Di luar CMS, berkas ini tidak melakukan apa-apa.
 */
export const isPreview = (() => {
  try {
    return window.parent !== window && window.parent.location.origin === window.location.origin;
  } catch {
    return false;
  }
})();

export interface PreviewMessage {
  type: 'cms-preview';
  settings?: Record<string, unknown>;
  language?: 'id' | 'en';
  /** Selector bagian yang sedang diubah. */
  section?: string;
}

export function connectPreview(onContent: (settings: Settings, language: 'id' | 'en') => void) {
  let section: string | undefined;

  const showSection = (retries = 12) => {
    if (!section) return;
    const target = document.querySelector<HTMLElement>(section);
    if (!target) {
      if (retries > 0) window.setTimeout(() => showSection(retries - 1), 250);
      return;
    }
    const top = target.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
  };

  const onMessage = (e: MessageEvent<PreviewMessage>) => {
    if (e.origin !== window.location.origin || e.source !== window.parent || e.data?.type !== 'cms-preview') return;
    if (e.data.settings) onContent(e.data.settings as Settings, e.data.language ?? 'id');
    if (e.data.section && e.data.section !== section) {
      section = e.data.section;
      window.setTimeout(showSection, 60);
    }
  };
  // Tautan tidak dibuka supaya pratinjau tetap di halaman yang sedang diubah.
  const onClick = (e: MouseEvent) => {
    if ((e.target as Element).closest?.('a')) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  // Ganti Komputer/HP membuat letak bagiannya bergeser.
  const onResize = () => window.setTimeout(showSection, 60);

  window.addEventListener('message', onMessage);
  window.addEventListener('resize', onResize);
  document.addEventListener('click', onClick, true);
  window.parent.postMessage({ type: 'cms-preview-ready' }, window.location.origin);
  return () => {
    window.removeEventListener('message', onMessage);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('click', onClick, true);
  };
}

import { useEffect } from 'react';

let current = false;

/** Apakah masih ada perubahan yang belum disimpan di halaman yang sedang dibuka. */
export const hasUnsaved = () => current;
export const clearUnsaved = () => {
  current = false;
};

/** Tandai halaman ini punya perubahan, supaya CMS mengingatkan sebelum pindah atau menutup. */
export function useUnsaved(dirty: boolean) {
  useEffect(() => {
    current = dirty;
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => {
      current = false;
      window.removeEventListener('beforeunload', warn);
    };
  }, [dirty]);
}

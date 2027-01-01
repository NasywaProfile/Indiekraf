import { useEffect, useState } from 'react';
import type { ConfirmDialogOptions } from '../components/ToastContainer';
import { clearUnsaved, hasUnsaved } from './unsaved';

/** Alamat di dalam CMS, misalnya "#blog/9" berarti artikel nomor 9 di halaman Blog. */
export interface Route {
  page: string;
  sub: string;
}

const parse = (hash: string): Route => {
  const [page = '', sub = ''] = hash.replace(/^#\/?/, '').split('/');
  return { page: page || 'start', sub };
};

export const go = (page: string, sub = '') => {
  window.location.hash = sub ? `${page}/${sub}` : page;
};

/** Halaman yang sedang dibuka. Bertanya dulu kalau masih ada perubahan yang belum disimpan. */
export function useRoute(confirmDialog: (options: ConfirmDialogOptions) => void): Route {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    let current = window.location.hash;
    const onHashChange = () => {
      const next = window.location.hash;
      if (next === current) return;
      if (hasUnsaved()) {
        window.history.replaceState(null, '', current || '#');
        confirmDialog({
          title: 'Perubahan belum disimpan',
          message: 'Kalau pindah sekarang, yang baru kamu ubah di halaman ini hilang.',
          confirmText: 'Pindah tanpa menyimpan',
          cancelText: 'Tetap di sini',
          onConfirm: () => {
            clearUnsaved();
            window.location.hash = next;
          },
        });
        return;
      }
      current = next;
      setHash(next);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [confirmDialog]);

  return parse(hash);
}

import { apiFetch } from './api';

const MAX_SIDE = 1920;

/** Perkecil foto besar sebelum dikirim, karena server menolak berkas di atas 2 MB. */
async function shrink(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size <= 1024 * 1024) return file;
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext('2d');
  if (!context) return file;
  // WebP menjaga bagian transparan; JPEG dipakai untuk foto biasa.
  const type = file.type === 'image/jpeg' ? 'image/jpeg' : 'image/webp';
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>(done => canvas.toBlob(done, type, 0.85));
  if (!blob || blob.size >= file.size) return file;
  return new File([blob], file.name.replace(/\.[^.]+$/, '') + (type === 'image/jpeg' ? '.jpg' : '.webp'), { type });
}

/** Unggah satu PDF untuk e-book dan kembalikan alamatnya. */
export async function uploadPdf(file: File): Promise<string> {
  const body = new FormData();
  body.append('file', file);
  const res = await apiFetch('/api/research/upload', { method: 'POST', body });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.url) {
    throw new Error(data.error || data.message || (res.status === 413 ? 'PDF-nya terlalu besar untuk server.' : 'PDF belum bisa diunggah. Coba lagi.'));
  }
  return data.url;
}

/** Unggah satu gambar dan kembalikan alamatnya. */
export async function uploadImage(file: File): Promise<string> {
  const body = new FormData();
  body.append('image', await shrink(file));
  const res = await apiFetch('/api/upload', { method: 'POST', body });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.url) {
    throw new Error(data.error || (res.status === 413 ? 'Gambarnya terlalu besar. Coba gambar di bawah 2 MB.' : 'Gambar belum bisa diunggah. Coba lagi.'));
  }
  return data.url;
}

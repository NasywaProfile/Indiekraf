/**
 * fetch untuk API yang wajib login: memasang token CMS di setiap permintaan
 * dan kembali ke halaman login kalau sesinya sudah tidak berlaku.
 */
export async function apiFetch(url: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set('Accept', 'application/json');

  const token = localStorage.getItem('cms_token');
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const res = await fetch(url, { ...init, headers });
  if (res.status === 401) {
    localStorage.removeItem('cms_token');
    window.location.reload();
    throw new Error('Sesi login berakhir. Silakan masuk lagi.');
  }
  return res;
}

/** Kirim atau ambil data JSON. Melempar pesan yang bisa langsung dibaca pengguna kalau gagal. */
export async function apiJson<T = any>(url: string, method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET', body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await apiFetch(url, {
      method,
      ...(body !== undefined && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
    });
  } catch (err) {
    if (err instanceof TypeError) throw new Error('Tidak bisa terhubung ke server. Periksa internet lalu coba lagi.');
    throw err;
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || data?.success === false) {
    throw new Error(data?.error || data?.message || `Server menolak permintaan ini (kode ${res.status}).`);
  }
  return data as T;
}

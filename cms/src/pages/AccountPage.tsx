import React, { useState, useEffect } from 'react';
import { Loading, PageTitle } from '../components/PageParts';
import PasswordField from '../components/PasswordField';
import { useToast } from '../context/ToastContext';
import { apiFetch } from '../lib/api';

export default function AccountPage() {
  // Account Credentials state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSavingAccount, setIsSavingAccount] = useState(false);

  // Kunci cadangan (master key) state
  const [masterKey, setMasterKey] = useState('');
  const [showMasterKey, setShowMasterKey] = useState(false);
  const [isSavingMasterKey, setIsSavingMasterKey] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setIsLoading(true);
    try {
      const res = await apiFetch('/api/auth/profile');
      if (res.ok) {
        const data = await res.json();
        setUsername(data.username || '');
      }
    } catch (err) {
      console.error('Failed to fetch profile:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveMasterKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!masterKey || masterKey.trim().length < 12) {
      toast.error('Kunci cadangan minimal 12 karakter.');
      return;
    }
    setIsSavingMasterKey(true);
    try {
      const res = await apiFetch('/api/auth/update-master-key', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ master_key: masterKey }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success('Kunci cadangan yang baru sudah berlaku.', 'Tersimpan');
        setMasterKey('');
      } else {
        toast.error(data.message || 'Kunci cadangan belum tersimpan.');
      }
    } catch {
      toast.error('Tidak bisa terhubung ke server. Periksa internet lalu coba lagi.');
    } finally {
      setIsSavingMasterKey(false);
    }
  };

  const handleSaveAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || username.trim().length < 3) {
      toast.error('Username minimal 3 huruf.');
      return;
    }
    if (password && password.trim().length < 8) {
      toast.error('Password minimal 8 karakter.');
      return;
    }
    setIsSavingAccount(true);
    try {
      const res = await apiFetch('/api/auth/update-account-direct', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success('Pakai username dan password ini saat masuk berikutnya.', 'Tersimpan');
        setPassword('');
      } else {
        toast.error(data.message || 'Akun belum tersimpan.');
      }
    } catch {
      toast.error('Tidak bisa terhubung ke server. Periksa internet lalu coba lagi.');
    } finally {
      setIsSavingAccount(false);
    }
  };

  if (isLoading) return <Loading />;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <PageTitle title="Username dan password" intro="Dipakai untuk masuk ke CMS ini." />

      <form onSubmit={handleSaveAccount} className="cms-card space-y-5 p-4 sm:p-6">
        <h2 className="text-lg font-semibold text-[#0A2472]">Akun untuk masuk</h2>
        <div>
          <label htmlFor="account-username" className="cms-label">Username</label>
          <input id="account-username" className="cms-input" type="text" autoComplete="username" value={username} onChange={e => setUsername(e.target.value)} required />
        </div>
        <PasswordField id="account-password" autoComplete="new-password" required={false} label="Password baru" help="Minimal 8 karakter. Kosongkan kalau tidak ingin menggantinya." value={password} onChange={setPassword} shown={showPassword} onToggle={() => setShowPassword(!showPassword)} />
        <button type="submit" disabled={isSavingAccount} className="cms-btn cms-btn-main">{isSavingAccount ? 'Menyimpan…' : 'Simpan akun'}</button>
      </form>

      <form onSubmit={handleSaveMasterKey} className="cms-card space-y-5 p-4 sm:p-6">
        <div>
          <h2 className="text-lg font-semibold text-[#0A2472]">Kunci cadangan</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">Dipakai kalau lupa password, lewat tulisan "Lupa password?" di halaman masuk. Catat dulu di tempat aman, karena setelah disimpan kuncinya tidak bisa dilihat lagi.</p>
        </div>
        <PasswordField id="account-key" autoComplete="new-password" label="Kunci cadangan baru" help="Minimal 12 karakter." value={masterKey} onChange={setMasterKey} shown={showMasterKey} onToggle={() => setShowMasterKey(!showMasterKey)} />
        <button type="submit" disabled={isSavingMasterKey} className="cms-btn">{isSavingMasterKey ? 'Menyimpan…' : 'Simpan kunci cadangan'}</button>
      </form>
    </div>
  );
}

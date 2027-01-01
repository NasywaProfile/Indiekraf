import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import Logo from '../../../web/src/components/Logo';
import type { AdminUser } from '../AdminApp';
import PasswordField from '../components/PasswordField';

interface LoginPageProps {
  onLogin: (token: string, user: AdminUser) => void;
}

type AuthMode = 'login' | 'master_key' | 'update_account';

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [mode, setMode] = useState<AuthMode>('login');

  // Form states - Normal Login
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Form states - Master Key Flow
  const [masterKey, setMasterKey] = useState('');
  const [showMasterKey, setShowMasterKey] = useState(false);
  const [resetToken, setResetToken] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);

  // Feedback states
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const resetFeedback = () => {
    setError('');
    setSuccessMsg('');
  };

  // Step 1: Normal Login Submit
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });
      const contentType = res.headers.get('content-type') || '';
      let data: any = {};
      if (contentType.includes('application/json')) {
        data = await res.json();
      } else {
        throw new Error(`Server status ${res.status}`);
      }
      if (!res.ok) {
        setError(data.error || (res.status === 429 ? 'Terlalu banyak percobaan. Coba lagi dalam satu menit.' : 'Username atau password salah.'));
        return;
      }
      onLogin(data.token, data.user);
    } catch {
      setError('Tidak bisa terhubung ke server. Periksa internet lalu coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: Verify Security Master Key
  const handleMasterKeySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/verify-master-key', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ master_key: masterKey }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || 'Kunci cadangannya salah.');
        return;
      }
      setSuccessMsg('Kuncinya benar. Sekarang buat username dan password baru.');
      setResetToken(data.token);
      if (data.current_username) {
        setNewUsername(data.current_username);
      }
      setMode('update_account');
    } catch {
      setError('Tidak bisa terhubung ke server. Periksa internet lalu coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 3: Update Username & Password and Save
  const handleUpdateAccountSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetFeedback();
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/update-account', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          token: resetToken,
          username: newUsername,
          password: newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || 'Username dan password belum tersimpan.');
        return;
      }
      if (data.token && data.user) {
        onLogin(data.token, data.user);
      } else {
        setUsername(newUsername);
        setPassword(newPassword);
        setMasterKey('');
        setSuccessMsg('Sudah tersimpan. Silakan masuk.');
        setMode('login');
      }
    } catch {
      setError('Belum tersimpan. Coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  const titles = {
    login: ['Masuk ke CMS Indiekraf', 'Tempat mengubah isi website.'],
    master_key: ['Lupa password', 'Masukkan kunci cadangan untuk membuat password baru.'],
    update_account: ['Buat password baru', 'Dipakai untuk masuk mulai sekarang.'],
  } as const;
  const [title, intro] = titles[mode];

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0A2472] p-4">
      <div className="w-full max-w-md">
        <Logo onDark className="mx-auto mb-6 h-9 w-auto" />
        <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight text-[#0A2472]">{title}</h1>
          <p className="mt-1 mb-6 text-[15px] text-slate-600">{intro}</p>

          {error && <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{error}</p>}
          {successMsg && <p role="status" className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">{successMsg}</p>}

          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div>
                <label htmlFor="admin-username" className="cms-label">Username</label>
                <input id="admin-username" className="cms-input" type="text" autoComplete="username" value={username} onChange={e => setUsername(e.target.value)} required autoFocus />
              </div>
              <PasswordField id="admin-password" label="Password" autoComplete="current-password" value={password} onChange={setPassword} shown={showPassword} onToggle={() => setShowPassword(!showPassword)} />
              <button type="submit" id="admin-login-btn" disabled={isLoading} className="cms-btn cms-btn-main w-full">{isLoading ? 'Memeriksa…' : 'Masuk'}</button>
              <button type="button" onClick={() => { resetFeedback(); setMode('master_key'); }} className="mx-auto block min-h-10 cursor-pointer px-3 text-sm font-semibold text-blue-700 hover:underline">
                Lupa password?
              </button>
            </form>
          )}

          {mode === 'master_key' && (
            <form onSubmit={handleMasterKeySubmit} className="space-y-5">
              <PasswordField id="master-key" label="Kunci cadangan" autoComplete="off" value={masterKey} onChange={setMasterKey} shown={showMasterKey} onToggle={() => setShowMasterKey(!showMasterKey)} autoFocus />
              <button type="submit" disabled={isLoading} className="cms-btn cms-btn-main w-full">{isLoading ? 'Memeriksa…' : 'Lanjut'}</button>
              <button type="button" onClick={() => { resetFeedback(); setMode('login'); }} className="mx-auto flex min-h-10 cursor-pointer items-center gap-2 px-3 text-sm font-semibold text-blue-700 hover:underline">
                <ArrowLeft className="size-4" />
                Kembali ke halaman masuk
              </button>
            </form>
          )}

          {mode === 'update_account' && (
            <form onSubmit={handleUpdateAccountSubmit} className="space-y-5">
              <div>
                <label htmlFor="new-username" className="cms-label">Username baru</label>
                <input id="new-username" className="cms-input" type="text" autoComplete="username" value={newUsername} onChange={e => setNewUsername(e.target.value)} required autoFocus />
              </div>
              <PasswordField id="new-password" label="Password baru" autoComplete="new-password" help="Minimal 8 karakter." minLength={8} value={newPassword} onChange={setNewPassword} shown={showNewPassword} onToggle={() => setShowNewPassword(!showNewPassword)} />
              <button type="submit" disabled={isLoading} className="cms-btn cms-btn-main w-full">{isLoading ? 'Menyimpan…' : 'Simpan'}</button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

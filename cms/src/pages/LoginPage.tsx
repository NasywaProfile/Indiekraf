import React, { useState } from 'react';
import { Eye, EyeOff, LogIn, Shield, KeyRound, ArrowLeft, CheckCircle2, UserCheck, Save, Lock } from 'lucide-react';
import type { AdminUser } from '../AdminApp';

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
        setError(data.error || 'Login gagal');
        return;
      }
      onLogin(data.token, data.user);
    } catch {
      setError('Tidak dapat terhubung ke server. Pastikan server berjalan.');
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
        setError(data.message || 'Security Master Key salah! Akses ditolak.');
        return;
      }
      setSuccessMsg(data.message || 'Master Key terverifikasi!');
      setResetToken(data.token);
      if (data.current_username) {
        setNewUsername(data.current_username);
      }
      setMode('update_account');
    } catch {
      setError('Gagal menghubungi server.');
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
        setError(data.message || 'Gagal memperbarui username & password');
        return;
      }
      if (data.token && data.user) {
        onLogin(data.token, data.user);
      } else {
        setUsername(newUsername);
        setPassword(newPassword);
        setMasterKey('');
        setSuccessMsg('Username & Password berhasil diperbarui! Silakan klik Masuk.');
        setMode('login');
      }
    } catch {
      setError('Gagal memperbarui akun. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A2472] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo & Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 mb-4 shadow-xl">
            {mode === 'login' && <Shield className="w-8 h-8 text-white" />}
            {mode === 'master_key' && <Lock className="w-8 h-8 text-white" />}
            {mode === 'update_account' && <UserCheck className="w-8 h-8 text-white" />}
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
            Indiekraf CMS
          </h1>
          <p className="text-blue-200/70 text-sm font-medium">
            {mode === 'login' && 'Admin Panel — Kelola Konten Website'}
            {mode === 'master_key' && 'Pemulihan Akun via Master Key Admin'}
            {mode === 'update_account' && 'Update Username & Password Baru'}
          </p>
        </div>

        {/* Auth Card Container */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl">
          {/* Notifications */}
          {error && (
            <div className="mb-5 bg-red-500/20 border border-red-400/30 rounded-xl px-4 py-3 text-red-200 text-sm font-medium">
              ⚠️ {error}
            </div>
          )}

          {successMsg && (
            <div className="mb-5 bg-emerald-500/20 border border-emerald-400/30 rounded-xl px-4 py-3 text-emerald-200 text-sm font-medium flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-300 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* ── 1. LOGIN MODE ─────────────────────────────────── */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div>
                <label className="block text-white/80 text-xs font-bold uppercase tracking-widest mb-2">
                  Username
                </label>
                <input
                  type="text"
                  id="admin-username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                  autoFocus
                  placeholder="Masukkan username..."
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300/50 focus:border-blue-300/50 transition-all"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-white/80 text-xs font-bold uppercase tracking-widest">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      resetFeedback();
                      setMode('master_key');
                    }}
                    className="text-xs text-blue-200 hover:text-white font-medium hover:underline transition-colors"
                  >
                    Lupa Password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="admin-password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    placeholder="Masukkan password..."
                    className="w-full px-4 py-3 pr-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300/50 focus:border-blue-300/50 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-all cursor-pointer z-10 border border-white/20"
                    title={showPassword ? 'Sembunyikan Password' : 'Tampilkan Password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                id="admin-login-btn"
                disabled={isLoading}
                className="w-full py-3.5 bg-white text-[#0A2472] font-extrabold text-sm rounded-xl hover:bg-blue-50 active:scale-95 transition-all duration-200 flex items-center justify-center gap-3 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed mt-2"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-[#0A2472]/30 border-t-[#0A2472] rounded-full animate-spin" />
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    Masuk ke Dashboard
                  </>
                )}
              </button>
            </form>
          )}

          {/* ── 2. MASTER KEY RECOVERY MODE ─────────────────────── */}
          {mode === 'master_key' && (
            <form onSubmit={handleMasterKeySubmit} className="space-y-5">
              <p className="text-white/70 text-xs leading-relaxed">
                Masukkan <strong>Security Master Key Admin</strong> (Kunci Pemulihan Rahasia) untuk mengakses form pembaruan akun.
              </p>

              <div>
                <label className="block text-white/80 text-xs font-bold uppercase tracking-widest mb-2">
                  Security Master Key Admin
                </label>
                <div className="relative">
                  <input
                    type={showMasterKey ? 'text' : 'password'}
                    value={masterKey}
                    onChange={e => setMasterKey(e.target.value)}
                    required
                    autoFocus
                    placeholder="Masukkan Master Key Admin..."
                    className="w-full px-4 py-3 pr-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300/50 focus:border-blue-300/50 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowMasterKey(!showMasterKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-all cursor-pointer z-10 border border-white/20"
                    title={showMasterKey ? 'Sembunyikan Master Key' : 'Tampilkan Master Key'}
                  >
                    {showMasterKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-white text-[#0A2472] font-extrabold text-sm rounded-xl hover:bg-blue-50 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-[#0A2472]/30 border-t-[#0A2472] rounded-full animate-spin" />
                ) : (
                  <>
                    <KeyRound className="w-4 h-4" />
                    Verifikasi Master Key Admin
                  </>
                )}
              </button>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => {
                    resetFeedback();
                    setMode('login');
                  }}
                  className="inline-flex items-center gap-2 text-xs text-blue-200 hover:text-white font-medium transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Batal & Kembali ke Login
                </button>
              </div>
            </form>
          )}

          {/* ── 3. UPDATE ACCOUNT MODE (Username & Password Baru) ── */}
          {mode === 'update_account' && (
            <form onSubmit={handleUpdateAccountSubmit} className="space-y-5">
              <p className="text-white/70 text-xs leading-relaxed">
                Master Key terverifikasi! Silakan perbarui <strong>Username</strong> dan <strong>Password Baru</strong> Anda, lalu klik <strong>Save</strong>.
              </p>

              <div>
                <label className="block text-white/80 text-xs font-bold uppercase tracking-widest mb-2">
                  Username Baru
                </label>
                <input
                  type="text"
                  value={newUsername}
                  onChange={e => setNewUsername(e.target.value)}
                  required
                  autoFocus
                  placeholder="Masukkan username baru..."
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300/50 focus:border-blue-300/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-white/80 text-xs font-bold uppercase tracking-widest mb-2">
                  Password Baru
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    required
                    minLength={6}
                    placeholder="Masukkan password baru (min 6 karakter)..."
                    className="w-full px-4 py-3 pr-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/30 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300/50 focus:border-blue-300/50 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-all cursor-pointer z-10 border border-white/20"
                    title={showNewPassword ? 'Sembunyikan Password' : 'Tampilkan Password'}
                  >
                    {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-emerald-400 hover:bg-emerald-300 text-[#0A2472] font-extrabold text-sm rounded-xl active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-[#0A2472]/30 border-t-[#0A2472] rounded-full animate-spin" />
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save / Simpan Perubahan Akun
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

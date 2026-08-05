import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, Save, ShieldCheck, User, KeyRound, Eye, EyeOff, Lock, Key } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function EmailManager() {
  // Account Credentials state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSavingAccount, setIsSavingAccount] = useState(false);
  const [accountSuccessMsg, setAccountSuccessMsg] = useState('');

  // Master Key state
  const [masterKey, setMasterKey] = useState('');
  const [showMasterKey, setShowMasterKey] = useState(false);
  const [isSavingMasterKey, setIsSavingMasterKey] = useState(false);
  const [masterKeySuccessMsg, setMasterKeySuccessMsg] = useState('');

  const [isLoading, setIsLoading] = useState(true);
  const { addToast } = useToast();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/profile');
      if (res.ok) {
        const data = await res.json();
        setUsername(data.username || '');
        setPassword(data.password || '');
        setMasterKey(data.master_key || '');
      }
    } catch (err) {
      console.error('Failed to fetch profile:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveMasterKey = async (e: React.FormEvent) => {
    e.preventDefault();
    setMasterKeySuccessMsg('');
    if (!masterKey || masterKey.length < 4) {
      addToast('Master Key minimal 4 karakter', 'error');
      return;
    }
    setIsSavingMasterKey(true);
    try {
      const res = await fetch('/api/auth/update-master-key', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ master_key: masterKey }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const msg = data.message || 'Security Master Key Baru berhasil disimpan!';
        addToast(msg, 'success');
        setMasterKeySuccessMsg(msg);
        setTimeout(() => setMasterKeySuccessMsg(''), 6000);
      } else {
        addToast(data.message || 'Gagal mengubah Master Key', 'error');
      }
    } catch {
      addToast('Terjadi kesalahan koneksi server', 'error');
    } finally {
      setIsSavingMasterKey(false);
    }
  };

  const handleSaveAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setAccountSuccessMsg('');
    if (!username || username.trim().length < 3) {
      addToast('Username minimal 3 karakter', 'error');
      return;
    }
    if (!password || password.length < 4) {
      addToast('Password minimal 4 karakter', 'error');
      return;
    }
    setIsSavingAccount(true);
    try {
      const res = await fetch('/api/auth/update-account-direct', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const msg = data.message || 'Username & Password Admin berhasil diperbarui!';
        addToast(msg, 'success');
        setAccountSuccessMsg(msg);
        setTimeout(() => setAccountSuccessMsg(''), 6000);
      } else {
        addToast(data.message || 'Gagal mengubah akun', 'error');
      }
    } catch {
      addToast('Terjadi kesalahan koneksi server', 'error');
    } finally {
      setIsSavingAccount(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-3 border-blue-600/30 border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Lock className="w-6 h-6 text-blue-600" />
            <h1 className="text-xl font-bold text-slate-800">Keamanan & Kredensial Admin</h1>
          </div>
          <p className="text-slate-500 text-xs">
            Kelola Username, Password Login & Security Master Key (Kunci Pemulihan Rahasia).
          </p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Sistem Keamanan Terenkripsi (Bcrypt)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Card 1: Master Key Admin (Kunci Pemulihan Lupa Password) */}
        <form onSubmit={handleSaveMasterKey} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 mb-5">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800">Security Master Key Admin</h2>
                <p className="text-[11px] text-slate-400">Kunci pemulihan rahasia untuk mereset akun saat Lupa Password.</p>
              </div>
            </div>

            <div>
              <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                Kunci Rahasia (Master Key)
              </label>
              <div className="relative">
                <input
                  type={showMasterKey ? 'text' : 'password'}
                  value={masterKey}
                  onChange={e => setMasterKey(e.target.value)}
                  required
                  placeholder="Masukkan Master Key..."
                  className="w-full pl-4 pr-11 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowMasterKey(!showMasterKey)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  title={showMasterKey ? 'Sembunyikan' : 'Tampilkan'}
                >
                  {showMasterKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-400 leading-normal">
                Master Key ini di-masking (bintang/titik) demi keamanan. Klik ikon mata untuk melihat atau mengubahnya.
              </p>
            </div>
          </div>

          <div className="pt-6 space-y-3">
            {masterKeySuccessMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-emerald-700 text-xs font-semibold animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{masterKeySuccessMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSavingMasterKey}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {isSavingMasterKey ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Simpan Master Key Baru
                </>
              )}
            </button>
          </div>
        </form>

        {/* Card 2: Username & Password Login Akun Admin */}
        <form onSubmit={handleSaveAccount} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 mb-5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                <Key className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800">Kredensial Akun Admin</h2>
                <p className="text-[11px] text-slate-400">Username & Password aktif yang digunakan untuk login ke CMS.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-1.5">
                  Username Admin
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                    placeholder="Masukkan username admin..."
                    className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
                  />
                  <User className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-1.5">
                  Password Admin
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    placeholder="Masukkan password admin..."
                    className="w-full pl-4 pr-11 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    title={showPassword ? 'Sembunyikan' : 'Tampilkan'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-400 leading-normal">
                  Ketik password aktif/baru Anda di atas. Klik ikon mata untuk melihat karakter password.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 space-y-3">
            {accountSuccessMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-emerald-700 text-xs font-semibold animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{accountSuccessMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSavingAccount}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {isSavingAccount ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Simpan Username & Password
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Instruction Card */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50/50 border border-blue-100 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-blue-600 shrink-0" />
            <h3 className="text-xs font-bold text-slate-800">Sistem Keamanan Password & Master Key:</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed pl-6">
            Seluruh password disimpan dengan enkripsi aman Bcrypt. Gunakan ikon mata pada masing-masing bidang untuk menampilkan/menyembunyikan karakter.
          </p>
        </div>

        <div className="shrink-0 flex items-center gap-2 bg-white px-4 py-2 rounded-xl text-indigo-700 text-xs font-bold border border-indigo-100 shadow-sm">
          <CheckCircle2 className="w-4 h-4 text-indigo-600" />
          <span>Terhubung ke Database CMS</span>
        </div>
      </div>
    </div>
  );
}

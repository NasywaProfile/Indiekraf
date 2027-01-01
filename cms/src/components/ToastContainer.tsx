import { useEffect, useRef } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  title?: string;
}

export interface ConfirmDialogOptions {
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: 'danger' | 'primary';
  onConfirm: () => void;
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onCloseToast: (id: string) => void;
  confirmConfig: ConfirmDialogOptions | null;
  onConfirm: () => void;
  onCancelConfirm: () => void;
}

const STYLES = {
  success: { icon: CheckCircle2, color: 'text-emerald-700' },
  error: { icon: AlertCircle, color: 'text-red-700' },
  warning: { icon: AlertTriangle, color: 'text-amber-700' },
  info: { icon: Info, color: 'text-blue-700' },
};

function ToastItem({ toast, onClose }: { key?: React.Key; toast: ToastMessage; onClose: (id: string) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, toast.type === 'success' ? 4000 : 8000);
    return () => clearTimeout(timer);
  }, [toast.id, onClose]);

  const { icon: Icon, color } = STYLES[toast.type];
  return (
    <div role={toast.type === 'error' ? 'alert' : 'status'} className="cms-card pointer-events-auto flex w-full items-start gap-3 p-4 shadow-lg" style={{ animation: 'toastSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
      <Icon className={`mt-0.5 size-5 shrink-0 ${color}`} />
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-slate-900">{toast.title}</p>
        <p className="mt-0.5 text-sm leading-relaxed break-words text-slate-700">{toast.message}</p>
      </div>
      <button type="button" onClick={() => onClose(toast.id)} className="cms-icon-btn -mt-1.5 -mr-1.5" aria-label="Tutup pesan">
        <X className="size-4" />
      </button>
    </div>
  );
}

export default function ToastContainer({
  toasts,
  onCloseToast,
  confirmConfig,
  onConfirm,
  onCancelConfirm
}: ToastContainerProps) {
  return (
    <>
      {/* Dynamic Keyframes inline style */}
      <style>{`
        @keyframes toastSlideIn {
          from {
            opacity: 0;
            transform: translateY(-12px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>

      {/* Floating Toast List (Top Right) */}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-[9999] ml-auto flex max-w-md flex-col gap-3 px-4">
        {toasts.map(toast => (
          <ToastItem key={toast.id} toast={toast} onClose={onCloseToast} />
        ))}
      </div>

      {confirmConfig && <ConfirmDialog config={confirmConfig} onConfirm={onConfirm} onCancel={onCancelConfirm} />}
    </>
  );
}

function ConfirmDialog({ config, onConfirm, onCancel }: { config: ConfirmDialogOptions; onConfirm: () => void; onCancel: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  // showModal menahan fokus di dalam kotak dan menutupnya dengan tombol Esc.
  useEffect(() => dialog.current?.showModal(), []);

  return (
    <dialog ref={dialog} onCancel={e => { e.preventDefault(); onCancel(); }} aria-labelledby="confirm-title" aria-describedby="confirm-message" className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-6 shadow-xl backdrop:bg-slate-950/50">
      <h2 id="confirm-title" className="text-lg font-semibold text-[#0A2472]">{config.title || 'Lanjutkan?'}</h2>
      <p id="confirm-message" className="mt-2 text-[15px] leading-relaxed text-slate-700">{config.message}</p>
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button type="button" onClick={onCancel} className="cms-btn">{config.cancelText || 'Tidak jadi'}</button>
        <button type="button" onClick={onConfirm} className={`cms-btn ${config.confirmVariant === 'primary' ? 'cms-btn-main' : 'cms-btn-danger'}`}>{config.confirmText || 'Hapus'}</button>
      </div>
    </dialog>
  );
}

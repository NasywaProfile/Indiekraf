import { Eye, EyeOff } from 'lucide-react';

interface PasswordFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  shown: boolean;
  onToggle: () => void;
  autoComplete: string;
  help?: string;
  required?: boolean;
  minLength?: number;
  autoFocus?: boolean;
}

/** Kolom rahasia dengan tombol untuk melihat yang diketik. */
export default function PasswordField({ id, label, value, onChange, shown, onToggle, help, required = true, ...input }: PasswordFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="cms-label">{label}</label>
      <div className="flex gap-2">
        <input {...input} id={id} className="cms-input" type={shown ? 'text' : 'password'} aria-describedby={help && `${id}-help`} value={value} onChange={e => onChange(e.target.value)} required={required} />
        <button type="button" className="cms-btn" aria-pressed={shown} aria-label={`Lihat ${label.toLowerCase()}`} onClick={onToggle}>
          {shown ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
        </button>
      </div>
      {help && <p className="cms-help" id={`${id}-help`}>{help}</p>}
    </div>
  );
}

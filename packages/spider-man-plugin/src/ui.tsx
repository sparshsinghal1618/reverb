import { useEffect, useState } from 'react';
import type { CSSProperties, FC, ReactNode } from 'react';

const GLASS_PANEL: CSSProperties = {
  backgroundColor: 'rgba(17, 17, 19, 0.55)',
  backdropFilter: 'blur(18px) saturate(140%)',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  boxShadow: '0 24px 70px rgba(220, 38, 38, 0.16)',
};

const SOLID_PANEL: CSSProperties = {
  backgroundColor: 'rgba(9, 9, 11, 0.94)',
  border: '1px solid rgba(127, 29, 29, 0.55)',
  boxShadow: '0 18px 50px rgba(0, 0, 0, 0.45)',
};

export type PanelProps = {
  glass: boolean;
  className?: string;
  children: ReactNode;
};

export const Panel: FC<PanelProps> = ({ glass, className = '', children }) => (
  <section
    className={`rounded-2xl ${className}`}
    style={glass ? GLASS_PANEL : SOLID_PANEL}
  >
    {children}
  </section>
);

export type SectionHeaderProps = {
  title: string;
  hint?: string;
  action?: ReactNode;
};

export const SectionHeader: FC<SectionHeaderProps> = ({
  title,
  hint,
  action,
}) => (
  <div className="flex items-center justify-between gap-3">
    <div className="min-w-0">
      <h2 className="text-[11px] font-bold tracking-[0.28em] text-zinc-300 uppercase">
        {title}
      </h2>
      {hint ? <p className="mt-1 text-xs text-zinc-500">{hint}</p> : null}
    </div>
    {action}
  </div>
);

export type IconButtonProps = {
  label: string;
  children: ReactNode;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'ghost' | 'primary';
};

const sizeClasses = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-14 w-14',
};

export const IconButton: FC<IconButtonProps> = ({
  label,
  children,
  onClick,
  active = false,
  disabled = false,
  size = 'md',
  tone = 'ghost',
}) => {
  const toneClass =
    tone === 'primary'
      ? 'bg-red-600 text-white shadow-lg shadow-red-950/50 hover:bg-red-500'
      : active
        ? 'bg-red-500/15 text-red-400 hover:bg-red-500/25 hover:text-red-300'
        : 'text-zinc-300 hover:bg-white/10 hover:text-white';

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex shrink-0 items-center justify-center rounded-full transition disabled:cursor-not-allowed disabled:opacity-40 ${sizeClasses[size]} ${toneClass}`}
    >
      {children}
    </button>
  );
};

export type ToggleRowProps = {
  label: string;
  description: string;
  value: boolean;
  onChange: () => void;
};

export const ToggleRow: FC<ToggleRowProps> = ({
  label,
  description,
  value,
  onChange,
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={value}
    onClick={onChange}
    className="flex w-full items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition hover:border-red-500/40 hover:bg-white/[0.06]"
  >
    <span className="min-w-0">
      <span className="block text-sm font-semibold text-white">{label}</span>
      <span className="mt-0.5 block text-xs leading-relaxed text-zinc-400">
        {description}
      </span>
    </span>
    <span
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        value ? 'bg-red-600' : 'bg-zinc-700'
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
          value ? 'left-[22px]' : 'left-0.5'
        }`}
      />
    </span>
  </button>
);

export type CoverProps = {
  src?: string;
  alt: string;
  sizeClass?: string;
  roundedClass?: string;
};

export const Cover: FC<CoverProps> = ({
  src,
  alt,
  sizeClass = 'h-40 w-40',
  roundedClass = 'rounded-2xl',
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className={`${sizeClass} ${roundedClass} flex shrink-0 items-center justify-center border border-red-500/40 bg-gradient-to-br from-red-600 via-red-800 to-black`}
      >
        <span className="text-2xl font-black tracking-tight text-white/90">
          SM
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`${sizeClass} ${roundedClass} shrink-0 border border-white/10 object-cover`}
    />
  );
};

export type EmptyStateProps = {
  title: string;
  hint: string;
  icon?: ReactNode;
};

export const EmptyState: FC<EmptyStateProps> = ({ title, hint, icon }) => (
  <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-white/10 bg-black/20 px-4 py-8 text-center">
    {icon ? <span className="text-red-500/70">{icon}</span> : null}
    <p className="text-sm font-medium text-zinc-300">{title}</p>
    <p className="max-w-xs text-xs text-zinc-500">{hint}</p>
  </div>
);

export const StatusPill: FC<{ status: 'playing' | 'paused' | 'stopped' }> = ({
  status,
}) => {
  const label =
    status === 'playing' ? 'Playing' : status === 'paused' ? 'Paused' : 'Idle';
  const dotClass =
    status === 'playing'
      ? 'bg-red-400 animate-pulse'
      : status === 'paused'
        ? 'bg-amber-400'
        : 'bg-zinc-500';

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[11px] font-semibold tracking-widest text-zinc-300 uppercase">
      <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
      {label}
    </span>
  );
};

export const formatSeconds = (value: number): string => {
  if (!Number.isFinite(value) || value <= 0) {
    return '0:00';
  }
  const total = Math.floor(value);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

export const formatMs = (ms?: number): string =>
  formatSeconds((ms ?? 0) / 1000);

export const formatPlays = (plays: number): string =>
  plays === 1 ? '1 play' : `${plays} plays`;

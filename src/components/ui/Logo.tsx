import { cx } from '../../lib/cx';

/** The PAFU mark: a closed orbit around a fixed centre — the agent acting around you. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className={cx('shrink-0', className)}
    >
      <circle cx="16" cy="16" r="9.5" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.6" />
      <path
        d="M16 6.5A9.5 9.5 0 0 1 25.5 16"
        fill="none"
        stroke="var(--pafu-accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="3.2" fill="var(--pafu-accent)" />
    </svg>
  );
}

type WordmarkProps = {
  /** Renders the "Personalized Agent For U" line beneath the wordmark. */
  withSubtitle?: boolean;
  className?: string;
};

export function Wordmark({ withSubtitle = false, className }: WordmarkProps) {
  return (
    <span className={cx('flex items-center gap-2.5', className)}>
      <LogoMark className="h-7 w-7 text-ink" />
      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-semibold tracking-[0.14em] text-ink">PAFU</span>
        {withSubtitle && (
          <span className="mt-1 font-mono text-[9.5px] tracking-[0.13em] text-faint uppercase">
            Personalized Agent For U
          </span>
        )}
      </span>
    </span>
  );
}

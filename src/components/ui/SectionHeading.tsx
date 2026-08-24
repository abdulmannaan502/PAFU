import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Reveal } from './Reveal';

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-2 rounded-full border border-line bg-bg-elev/80 px-3 py-1.5',
        'font-mono text-[10.5px] tracking-[0.16em] text-muted uppercase',
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      {children}
    </span>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <Reveal className={cx(centered && 'flex flex-col items-center text-center', className)}>
      {eyebrow && <Eyebrow className="mb-6">{eyebrow}</Eyebrow>}
      <h2
        className={cx(
          'text-balance text-[30px] leading-[1.1] font-semibold tracking-[-0.025em] text-ink',
          'sm:text-[40px] lg:text-[48px]',
        )}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={cx(
            'text-pretty mt-5 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-[17px]',
            centered && 'mx-auto',
          )}
        >
          {lede}
        </p>
      )}
    </Reveal>
  );
}

/** Standard section shell: consistent rhythm, width and anchor offset across the page. */
export function Section({
  id,
  children,
  className,
  'aria-label': ariaLabel,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  'aria-label'?: string;
}) {
  return (
    <section id={id} aria-label={ariaLabel} className={cx('relative py-20 sm:py-28 lg:py-32', className)}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Car, Check, Clock, MapPin, Wallet } from 'lucide-react';
import { cx } from '../lib/cx';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { LogoMark } from './ui/Logo';

/** Cumulative reveal times, in ms, for each step of the scripted conversation. */
const STEP_DELAYS = [500, 1900, 3100, 4600, 5900];
const TOTAL_STEPS = STEP_DELAYS.length;
const RESTART_AFTER = 13_000;

function useScriptedSequence(enabled: boolean) {
  const [step, setStep] = useState(enabled ? 0 : TOTAL_STEPS);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!enabled) {
      setStep(TOTAL_STEPS);
      return;
    }

    setStep(0);
    const timers = STEP_DELAYS.map((delay, index) =>
      window.setTimeout(() => setStep(index + 1), delay),
    );
    timers.push(window.setTimeout(() => setCycle((c) => c + 1), RESTART_AFTER));

    return () => timers.forEach(window.clearTimeout);
  }, [enabled, cycle]);

  return step;
}

/**
 * Every step stays mounted and only fades in, so the card reserves its final
 * height from the first paint and the sequence never shifts the page.
 */
function Step({
  show,
  children,
  className,
}: {
  show: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden={!show}
      className={cx(
        'transition-[opacity,transform] duration-500 ease-out',
        show ? 'translate-y-0 opacity-100' : 'translate-y-2.5 opacity-0',
        className,
      )}
    >
      {children}
    </div>
  );
}

function Bubble({ children, from }: { children: ReactNode; from: 'user' | 'pafu' }) {
  return (
    <div className={cx('flex', from === 'user' ? 'justify-end' : 'justify-start')}>
      <div
        className={cx(
          'max-w-[86%] rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed sm:text-[14.5px]',
          from === 'user'
            ? 'rounded-br-md bg-surface-2 text-ink'
            : 'rounded-bl-md border border-line bg-bg/60 text-muted',
        )}
      >
        {children}
      </div>
    </div>
  );
}

const RIDE_DETAILS = [
  { icon: Clock, term: 'ETA', value: '18 min' },
  { icon: Wallet, term: 'Fare', value: '₹420' },
  { icon: MapPin, term: 'Pickup', value: 'Home' },
];

export function ChatPreview() {
  const reducedMotion = usePrefersReducedMotion();
  const step = useScriptedSequence(!reducedMotion);

  return (
    <figure className="relative m-0">
      {/* Ambient accent behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-8 -top-10 bottom-6 rounded-[40px] bg-accent/10 blur-3xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-line bg-bg-elev shadow-[0_28px_80px_-32px_rgba(0,0,0,0.9)]">
        {/* Card header */}
        <div className="flex items-center justify-between gap-3 border-b border-line bg-surface/40 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-5 w-5 text-ink" />
            <span className="text-[13px] font-medium tracking-[0.08em] text-ink">PAFU</span>
            <span className="hidden items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-faint uppercase sm:inline-flex">
              <span className="breathe h-1.5 w-1.5 rounded-full bg-mint" aria-hidden="true" />
              agent session
            </span>
          </div>
          <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.14em] text-accent-soft uppercase">
            Concept preview
          </span>
        </div>

        {/* Conversation */}
        <div className="flex flex-col gap-3 px-4 py-5 sm:px-5">
          <Step show={step >= 1}>
            <Bubble from="user">Book me a cab to the airport tomorrow at 5&nbsp;AM.</Bubble>
          </Step>

          <Step show={step >= 2}>
            <Bubble from="pafu">
              Got it. I'll use your saved pickup location and preferred ride.
            </Bubble>
          </Step>

          <Step show={step >= 3}>
            <div className="flex items-center gap-2.5 px-1 py-1 font-mono text-[11.5px] tracking-[0.04em] text-faint">
              {step >= 4 ? (
                <Check className="h-3.5 w-3.5 text-mint" aria-hidden="true" />
              ) : (
                <span
                  className="spin h-3.5 w-3.5 rounded-full border border-line-strong border-t-accent"
                  aria-hidden="true"
                />
              )}
              Checking availability…
            </div>
          </Step>

          <Step show={step >= 4}>
            <div className="rounded-2xl border border-line bg-surface/60 p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-[13.5px] font-medium text-ink">
                  <Car className="h-4 w-4 text-accent" aria-hidden="true" />
                  Ride found
                </span>
                <span className="font-mono text-[10px] tracking-[0.12em] text-faint uppercase">
                  Example
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-3 gap-2 text-[12px]">
                {RIDE_DETAILS.map(({ icon: Icon, term, value }) => (
                  <div key={term} className="rounded-xl border border-line bg-bg/60 px-3 py-2.5">
                    <dt className="flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.12em] text-faint uppercase">
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      {term}
                    </dt>
                    <dd className="mt-1.5 text-[13px] font-medium text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Step>

          <Step show={step >= 5}>
            <Bubble from="pafu">Ready to book.</Bubble>
            {/* Decorative only — the preview is not wired to any service. */}
            <div className="mt-3 flex gap-2" aria-hidden="true">
              <span className="rounded-full bg-accent/90 px-4 py-2 text-[12.5px] font-medium text-[#080a12]">
                Confirm
              </span>
              <span className="rounded-full border border-line px-4 py-2 text-[12.5px] text-muted">
                Change details
              </span>
            </div>
          </Step>
        </div>
      </div>

      <figcaption className="text-pretty mt-4 px-1 font-mono text-[10.5px] leading-relaxed tracking-[0.06em] text-faint">
        Illustrative example of the intended experience. PAFU is in development and is not connected
        to any third-party service.
      </figcaption>
    </figure>
  );
}

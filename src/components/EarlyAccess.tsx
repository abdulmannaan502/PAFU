import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { cx } from '../lib/cx';
import { isValidEmail, subscribe } from '../lib/subscribe';
import { Reveal } from './ui/Reveal';
import { Eyebrow } from './ui/SectionHeading';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function EarlyAccess() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValidEmail(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setMessage('');

    try {
      await subscribe(email);
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    }
  }

  const invalid = status === 'error';

  return (
    <section id="early-access" aria-label="Early access" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-bg-elev/70 px-6 py-14 text-center sm:px-12 sm:py-20">
            <div
              aria-hidden="true"
              className="pafu-glow pointer-events-none absolute inset-x-0 top-0 h-64 opacity-70"
            />
            <div
              aria-hidden="true"
              className="pafu-grid pointer-events-none absolute inset-0 opacity-40"
            />

            <div className="relative mx-auto max-w-xl">
              <Eyebrow>Early access</Eyebrow>

              <h2 className="text-balance mt-6 text-[32px] leading-[1.08] font-semibold tracking-[-0.03em] text-ink sm:text-[44px]">
                Be early to PAFU.
              </h2>

              <p className="text-pretty mt-5 text-[15px] leading-relaxed text-muted sm:text-[17px]">
                We're building PAFU from the ground up. Join the early-access list and help shape
                what your personal AI agent should be able to do.
              </p>

              {status === 'success' ? (
                <div
                  className="mt-10 flex flex-col items-center gap-3"
                  role="status"
                  aria-live="polite"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-mint/40 bg-mint/10">
                    <Check className="h-5 w-5 text-mint" aria-hidden="true" />
                  </span>
                  <p className="text-[19px] font-semibold tracking-[-0.01em] text-ink">
                    You're on the list.
                  </p>
                  <p className="text-[13.5px] text-faint">
                    We'll be in touch as PAFU takes shape.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-10">
                  <div className="mx-auto flex w-full max-w-lg flex-col gap-3 sm:flex-row">
                    <div className="flex-1">
                      <label htmlFor="early-access-email" className="sr-only">
                        Your email
                      </label>
                      <input
                        id="early-access-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="Your email"
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          if (status === 'error') {
                            setStatus('idle');
                            setMessage('');
                          }
                        }}
                        aria-invalid={invalid}
                        aria-describedby={invalid ? 'early-access-error' : undefined}
                        className={cx(
                          'w-full rounded-full border bg-bg/70 px-5 py-3.5 text-[14.5px] text-ink',
                          'placeholder:text-faint focus:outline-none',
                          invalid ? 'border-amber/70' : 'border-line-strong focus:border-accent/70',
                        )}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[14.5px] font-semibold text-bg transition-all duration-200 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === 'submitting' ? 'Joining…' : 'Join Early Access'}
                      {status !== 'submitting' && (
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </div>

                  <p
                    id="early-access-error"
                    role="alert"
                    aria-live="polite"
                    className={cx(
                      'mt-3 text-[13px] transition-opacity duration-200',
                      invalid ? 'text-amber opacity-100' : 'opacity-0',
                    )}
                  >
                    {message || ' '}
                  </p>

                  <p className="mt-2 font-mono text-[10px] tracking-[0.12em] text-faint uppercase">
                    No spam. Just PAFU updates.
                  </p>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

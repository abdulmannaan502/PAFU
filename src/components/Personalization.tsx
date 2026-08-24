import { Check } from 'lucide-react';
import { Reveal } from './ui/Reveal';
import { Section, SectionHeading } from './ui/SectionHeading';

const PREFERENCES = [
  'Home address',
  'Work address',
  'Preferred transport',
  'Favorite products',
  'Preferred restaurants',
  'Payment preferences',
  'Spending limits',
  'Travel preferences',
];

const RESOLVED = [
  { label: 'Pickup', value: 'Home' },
  { label: 'Destination', value: 'Work' },
  { label: 'Preferred ride', value: 'Saved preference' },
  { label: 'Payment', value: 'Saved preference' },
];

export function Personalization() {
  return (
    <Section aria-label="Personalization">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Personalization"
            title="Built around you."
            lede="An agent is only useful if it knows your context. PAFU is designed to hold the preferences you would otherwise re-enter every single time."
          />

          <Reveal delay={120}>
            <ul className="mt-9 grid grid-cols-1 gap-x-6 gap-y-0 sm:grid-cols-2">
              {PREFERENCES.map((preference) => (
                <li
                  key={preference}
                  className="flex items-center gap-3 border-b border-line py-3.5 text-[14px] text-muted"
                >
                  <span className="h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {preference}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={200}>
            <p className="text-pretty mt-8 text-[14px] leading-relaxed text-faint">
              This is the meaning behind the name —{' '}
              <span className="text-muted">Personalized Agent For U</span>.
            </p>
          </Reveal>
        </div>

        {/* Worked example */}
        <Reveal delay={140} className="lg:sticky lg:top-28">
          <figure className="m-0 overflow-hidden rounded-2xl border border-line bg-bg-elev">
            <div className="flex items-center justify-between border-b border-line bg-surface/40 px-5 py-3">
              <span className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                Example
              </span>
              <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.14em] text-accent-soft uppercase">
                Concept preview
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-br-md bg-surface-2 px-4 py-3 text-[14px] text-ink">
                  Book my usual ride to work.
                </p>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                  PAFU already knows
                </p>
                <dl className="mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface/40">
                  {RESOLVED.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-4 px-4 py-3">
                      <dt className="text-[13px] text-muted">{row.label}</dt>
                      <dd className="flex items-center gap-2.5 text-[13px] font-medium text-ink">
                        <span className="font-mono text-[11px] text-faint" aria-hidden="true">
                          →
                        </span>
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-mint/25 bg-mint/[0.06] px-4 py-3">
                <Check className="h-4 w-4 text-mint" aria-hidden="true" />
                <span className="text-[14px] font-medium text-ink">Done.</span>
              </div>
            </div>

            <figcaption className="text-pretty border-t border-line px-5 py-3.5 font-mono text-[10px] leading-relaxed tracking-[0.06em] text-faint">
              Illustrative example of the intended experience.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </Section>
  );
}

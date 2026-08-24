import { cx } from '../lib/cx';
import { Reveal } from './ui/Reveal';
import { Section, SectionHeading } from './ui/SectionHeading';

const TODAY_STEPS = ['Your intent', 'Maps', 'Ride app', 'Payment', 'Tracking', 'Confirmation'];
const PAFU_STEPS = ['PAFU', 'One conversation', 'Completed outcome'];

function FlowColumn({
  label,
  caption,
  steps,
  accent,
}: {
  label: string;
  caption: string;
  steps: string[];
  accent: boolean;
}) {
  return (
    <div
      className={cx(
        'relative flex h-full flex-col rounded-2xl border p-6 sm:p-8',
        accent ? 'border-accent/25 bg-accent/[0.04]' : 'border-line bg-bg-elev/50',
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span
          className={cx(
            'font-mono text-[10.5px] tracking-[0.16em] uppercase',
            accent ? 'text-accent-soft' : 'text-faint',
          )}
        >
          {label}
        </span>
        <span className="font-mono text-[10.5px] tracking-[0.1em] text-faint">{caption}</span>
      </div>

      <ol className="mt-7 flex flex-1 flex-col items-center justify-between py-2">
        {steps.map((step, index) => (
          <li key={step} className="flex w-full flex-1 flex-col items-center last:flex-none">
            <div
              className={cx(
                'w-full max-w-[280px] rounded-xl border px-4 py-3 text-center text-[13.5px] transition-colors',
                accent && index === steps.length - 1
                  ? 'border-accent/40 bg-accent/10 font-medium text-ink'
                  : accent && index === 0
                    ? 'border-accent/30 bg-surface font-semibold tracking-[0.1em] text-ink'
                    : 'border-line bg-surface/60 text-muted',
              )}
            >
              {step}
            </div>
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className={cx(
                  'my-1.5 w-px flex-1 self-center',
                  accent ? 'min-h-8 bg-accent/40' : 'min-h-5 bg-line-strong',
                )}
              />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Problem() {
  return (
    <Section aria-label="The problem">
      <SectionHeading
        eyebrow="The gap"
        title="AI can answer. You still have to do the work."
        lede="Completing a simple task still means switching between apps, entering the same information again, comparing options, making a payment and then tracking whether it actually happened."
      />

      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
        <Reveal className="h-full">
          <FlowColumn
            label="Today"
            caption="6 steps"
            steps={TODAY_STEPS}
            accent={false}
          />
        </Reveal>
        <Reveal delay={120} className="h-full">
          <FlowColumn label="With PAFU" caption="1 request" steps={PAFU_STEPS} accent />
        </Reveal>
      </div>
    </Section>
  );
}

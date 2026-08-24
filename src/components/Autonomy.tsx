import { Reveal } from './ui/Reveal';
import { Section, SectionHeading } from './ui/SectionHeading';
import { cx } from '../lib/cx';

type Level = {
  name: string;
  filled: number;
  tone: string;
  description: string;
  exampleLabel: string;
  examples: string[];
};

const LEVELS: Level[] = [
  {
    name: 'Automatic',
    filled: 1,
    tone: 'bg-mint',
    description: 'Low-risk, familiar actions PAFU has done for you before.',
    exampleLabel: 'Example',
    examples: ['“Order my usual groceries.”'],
  },
  {
    name: 'Ask first',
    filled: 2,
    tone: 'bg-amber',
    description: 'Higher-cost or unfamiliar actions get a check before anything happens.',
    exampleLabel: 'Example',
    examples: ['“Buy these headphones for ₹8,000?”'],
  },
  {
    name: 'Always confirm',
    filled: 3,
    tone: 'bg-violet',
    description: 'Sensitive actions always require your explicit approval.',
    exampleLabel: 'Examples',
    examples: ['Bank transfers', 'Important account changes', 'Sensitive communications'],
  },
];

export function Autonomy() {
  return (
    <Section aria-label="Controlled autonomy">
      <SectionHeading
        eyebrow="Trust & control"
        title="You decide how much PAFU can do."
        lede="Autonomy is a setting, not a default. Every category of action is designed to sit at a permission level you choose."
        align="center"
      />

      <ul className="mt-14 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
        {LEVELS.map((level, index) => (
          <li key={level.name} className="h-full">
            <Reveal delay={index * 90} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-line bg-bg-elev/60 p-6 transition-colors duration-300 hover:border-line-strong sm:p-7">
                {/* Permission level meter */}
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {[0, 1, 2].map((slot) => (
                    <span
                      key={slot}
                      className={cx(
                        'h-1 w-8 rounded-full',
                        slot < level.filled ? level.tone : 'bg-line-strong',
                      )}
                    />
                  ))}
                </div>

                <h3 className="mt-5 font-mono text-[12px] tracking-[0.18em] text-ink uppercase">
                  {level.name}
                </h3>
                <p className="text-pretty mt-3 text-[14px] leading-relaxed text-muted">
                  {level.description}
                </p>

                <div className="mt-8">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                    {level.exampleLabel}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {level.examples.map((example) => (
                      <li
                        key={example}
                        className="rounded-lg border border-line bg-surface/50 px-3.5 py-2.5 text-[13px] text-ink"
                      >
                        {example}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal delay={200}>
        <p className="text-balance mx-auto mt-12 max-w-2xl text-center text-[16px] leading-relaxed text-muted sm:text-[18px]">
          PAFU is designed to act{' '}
          <span className="font-medium text-ink">with permission, not blindly</span>.
        </p>
      </Reveal>
    </Section>
  );
}

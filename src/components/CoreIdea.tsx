import { cx } from '../lib/cx';
import { Reveal } from './ui/Reveal';
import { Section, SectionHeading } from './ui/SectionHeading';

const ERA = ['Search', 'Apps', 'Chatbots', 'AI Assistants', 'AI Agents'];

export function CoreIdea() {
  return (
    <Section aria-label="The core idea">
      <SectionHeading
        eyebrow="The shift"
        title="From asking AI questions to delegating outcomes."
        lede="PAFU is designed around a simple idea: you shouldn't have to explain every step. Tell your agent what you want accomplished."
        align="center"
      />

      <Reveal delay={120} className="mt-16">
        <div className="relative">
          {/* Vertical rail for the stacked layout */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 w-px bg-gradient-to-b from-line-strong via-line-strong to-accent lg:hidden"
          />

          <ol className="relative flex flex-col gap-4 lg:grid lg:grid-cols-5 lg:gap-5">
            {ERA.map((era, index) => {
              const isLast = index === ERA.length - 1;
              return (
                <li key={era} className="relative flex items-center gap-4 lg:block">
                  {/* Segment bridging this node to the next one, side-by-side layout only */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={cx(
                        'absolute top-6 -right-5 left-[3.25rem] hidden h-px lg:block',
                        index === ERA.length - 2
                          ? 'bg-gradient-to-r from-line-strong to-accent'
                          : 'bg-line-strong',
                      )}
                    />
                  )}
                  <span
                    className={cx(
                      'relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border bg-bg-elev font-mono text-[11px]',
                      isLast
                        ? 'border-accent/60 text-accent-soft shadow-[0_0_30px_-6px_rgba(109,139,255,0.7)]'
                        : 'border-line text-faint',
                    )}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="lg:mt-5">
                    <p
                      className={cx(
                        'text-[16px] tracking-[-0.01em] sm:text-[18px]',
                        isLast ? 'font-semibold text-ink' : 'font-medium text-muted',
                      )}
                    >
                      {era}
                    </p>
                    {isLast && (
                      <p className="mt-1.5 font-mono text-[10.5px] tracking-[0.14em] text-accent-soft uppercase">
                        Where PAFU is being built
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Reveal>
    </Section>
  );
}

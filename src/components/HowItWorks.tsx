import { BrainCircuit, CheckCircle2, ListTree, Play, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from './ui/Reveal';
import { Section, SectionHeading } from './ui/SectionHeading';

type Step = { n: string; title: string; body: string; icon: LucideIcon };

const STEPS: Step[] = [
  { n: '01', title: 'Understand', body: 'PAFU understands what you want.', icon: BrainCircuit },
  { n: '02', title: 'Remember', body: 'It uses your saved preferences and context.', icon: Sparkles },
  { n: '03', title: 'Plan', body: 'It determines the steps needed.', icon: ListTree },
  { n: '04', title: 'Execute', body: 'It interacts with authorized services.', icon: Play },
  { n: '05', title: 'Verify', body: 'It confirms the task actually happened.', icon: CheckCircle2 },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" aria-label="How PAFU works">
      <SectionHeading
        eyebrow="How it works"
        title="One request. Multiple actions. One outcome."
        lede="The intended flow behind every PAFU request — designed so a single sentence turns into a finished result."
      />

      <div className="relative mt-14">
        {/* Vertical rail for the single-column layout */}
        <div aria-hidden="true" className="rule-y absolute top-4 bottom-4 left-[22px] w-px sm:hidden" />

        <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {STEPS.map((step, index) => (
            <li key={step.n} className="relative">
              {/* Segment bridging this step to the next one, side-by-side layout only */}
              {index < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-[22px] -right-6 left-12 hidden h-px bg-line-strong lg:block"
                />
              )}
              <Reveal delay={index * 80} className="flex gap-5 lg:block">
                <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-bg-elev text-accent">
                  <step.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div className="lg:mt-6">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-faint">{step.n}</span>
                  <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.01em] text-ink">
                    {step.title}
                  </h3>
                  <p className="text-pretty mt-2 text-[14px] leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <Reveal delay={200} className="mt-14">
        <div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-line bg-bg-elev/50 px-6 py-6 sm:gap-5">
          {['Intent', 'Execution', 'Outcome'].map((label, index) => (
            <span key={label} className="flex items-center gap-3 sm:gap-5">
              {index > 0 && (
                <span className="font-mono text-[13px] text-line-strong" aria-hidden="true">
                  →
                </span>
              )}
              <span className="font-mono text-[12px] tracking-[0.2em] text-ink uppercase sm:text-[13px]">
                {label}
              </span>
            </span>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

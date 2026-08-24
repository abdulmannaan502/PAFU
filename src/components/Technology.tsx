import {
  BadgeCheck,
  Brain,
  ChevronDown,
  CircleUser,
  Database,
  Flag,
  ListTree,
  Plug,
  ShieldCheck,
  Globe,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cx } from '../lib/cx';
import { Reveal } from './ui/Reveal';
import { Section, SectionHeading } from './ui/SectionHeading';

type Layer = {
  name: string;
  note: string;
  icon: LucideIcon;
  /** Endpoints of the flow, rendered lighter than the platform layers. */
  kind: 'endpoint' | 'core' | 'planned';
};

const LAYERS: Layer[] = [
  { name: 'User', note: 'States the outcome they want.', icon: CircleUser, kind: 'endpoint' },
  { name: 'PAFU Agent', note: 'Interprets the request in context.', icon: Brain, kind: 'core' },
  { name: 'Intent & Planning', note: 'Breaks the goal into ordered steps.', icon: ListTree, kind: 'core' },
  { name: 'Personal Memory', note: 'Applies your saved preferences.', icon: Database, kind: 'core' },
  { name: 'Permission Engine', note: 'Checks what it is allowed to do.', icon: ShieldCheck, kind: 'core' },
  { name: 'Tool / API Layer', note: 'Calls the right service for the step.', icon: Plug, kind: 'core' },
  { name: 'External Services', note: 'Planned integrations — none connected yet.', icon: Globe, kind: 'planned' },
  { name: 'Verification', note: 'Confirms the task actually happened.', icon: BadgeCheck, kind: 'core' },
  { name: 'Outcome', note: 'Reported back to you.', icon: Flag, kind: 'endpoint' },
];

export function Technology() {
  return (
    <Section aria-label="Technology">
      <SectionHeading
        eyebrow="Architecture"
        title="An AI agent built for execution."
        lede="The long-term platform combines agentic reasoning, persistent personal context, tool orchestration, permissions and outcome verification."
        align="center"
      />

      <Reveal delay={120} className="mt-14">
        <ol className="mx-auto flex max-w-2xl flex-col">
          {LAYERS.map((layer, index) => (
            <li key={layer.name} className="flex flex-col items-stretch">
              <div
                className={cx(
                  'flex items-center gap-4 rounded-xl border px-4 py-3.5 sm:px-5',
                  layer.kind === 'endpoint' && 'border-line bg-transparent',
                  layer.kind === 'core' && 'border-line bg-bg-elev',
                  layer.kind === 'planned' && 'border-dashed border-line-strong bg-transparent',
                )}
              >
                <span
                  className={cx(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line',
                    layer.kind === 'core' ? 'bg-surface text-accent' : 'bg-transparent text-faint',
                  )}
                >
                  <layer.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3
                    className={cx(
                      'text-[14.5px] font-medium tracking-[-0.01em]',
                      layer.kind === 'planned' ? 'text-muted' : 'text-ink',
                    )}
                  >
                    {layer.name}
                  </h3>
                  <p className="text-pretty mt-0.5 text-[12.5px] leading-relaxed text-faint">
                    {layer.note}
                  </p>
                </div>
              </div>

              {index < LAYERS.length - 1 && (
                <span className="my-1.5 flex flex-col items-center" aria-hidden="true">
                  <span className="h-4 w-px bg-line-strong" />
                  <ChevronDown className="-mt-[7px] h-3 w-3 text-line-strong" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal delay={180}>
        <p className="text-pretty mx-auto mt-10 max-w-xl text-center font-mono text-[10.5px] leading-relaxed tracking-[0.06em] text-faint uppercase">
          Target architecture. PAFU is in active development and does not yet have live third-party
          integrations.
        </p>
      </Reveal>
    </Section>
  );
}

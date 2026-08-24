import { Reveal } from './ui/Reveal';
import { Section, SectionHeading } from './ui/SectionHeading';

const DOMAINS = [
  'Mobility',
  'Commerce',
  'Food',
  'Travel',
  'Payments',
  'Appointments',
  'Home Services',
  'Productivity',
];

const RADIUS = 39; // % of the square container, measured from its centre

/** Positions the domains evenly around the circle, starting at the top. */
const NODES = DOMAINS.map((label, index) => {
  const angle = (-90 + (360 / DOMAINS.length) * index) * (Math.PI / 180);
  return {
    label,
    x: 50 + RADIUS * Math.cos(angle),
    y: 50 + RADIUS * Math.sin(angle),
  };
});

export function Vision() {
  return (
    <Section id="vision" aria-label="Vision">
      <SectionHeading
        eyebrow="Long-term vision"
        title="One agent. Your digital life."
        align="center"
      />

      <Reveal delay={80}>
        <div className="text-pretty mx-auto mt-6 max-w-xl space-y-2 text-center text-[16px] leading-relaxed text-muted sm:text-[18px]">
          <p>Today, every service has its own app.</p>
          <p>Tomorrow, you may simply tell your personal agent what you want.</p>
        </div>
      </Reveal>

      {/* Radial map — desktop and tablet */}
      <Reveal delay={140} className="mt-16 hidden md:block">
        <div className="relative mx-auto aspect-square w-full max-w-[600px]">
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
            focusable="false"
          >
            <circle
              cx="50"
              cy="50"
              r={RADIUS}
              fill="none"
              stroke="var(--pafu-line)"
              strokeWidth="0.25"
              strokeDasharray="1.5 2.5"
            />
            {NODES.map((node) => (
              <line
                key={node.label}
                x1="50"
                y1="50"
                x2={node.x}
                y2={node.y}
                stroke="var(--pafu-line-strong)"
                strokeWidth="0.25"
              />
            ))}
          </svg>

          {/* Centre */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div
              aria-hidden="true"
              className="absolute -inset-10 rounded-full bg-accent/15 blur-3xl"
            />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-accent/40 bg-bg-elev">
              <span className="text-[15px] font-semibold tracking-[0.16em] text-ink">PAFU</span>
            </div>
          </div>

          <ul>
            {NODES.map((node) => (
              <li
                key={node.label}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
              >
                <span className="block rounded-full border border-line bg-bg-elev px-4 py-2 text-[13px] whitespace-nowrap text-muted">
                  {node.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Stacked map — mobile */}
      <Reveal delay={140} className="mt-12 md:hidden">
        <div className="flex flex-col items-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-accent/40 bg-bg-elev text-[14px] font-semibold tracking-[0.16em] text-ink">
            PAFU
          </span>
          <span aria-hidden="true" className="my-4 h-6 w-px bg-line-strong" />
          <ul className="grid w-full grid-cols-2 gap-2.5">
            {DOMAINS.map((domain) => (
              <li
                key={domain}
                className="rounded-xl border border-line bg-bg-elev px-3.5 py-3 text-center text-[13px] text-muted"
              >
                {domain}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={200}>
        <p className="mt-12 text-center font-mono text-[10.5px] tracking-[0.12em] text-faint uppercase">
          Long-term direction — no current integrations
        </p>
      </Reveal>
    </Section>
  );
}

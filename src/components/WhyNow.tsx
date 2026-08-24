import { Reveal } from './ui/Reveal';
import { Section, SectionHeading } from './ui/SectionHeading';

const REASONS = [
  'AI models can increasingly reason across multiple steps.',
  'Modern AI systems can use tools and APIs.',
  'Digital services are increasingly API-driven.',
  'Consumers already manage everyday life through apps.',
  'The next interface opportunity is delegation.',
];

export function WhyNow() {
  return (
    <Section aria-label="Why now">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-16">
        <SectionHeading eyebrow="Why now" title="The technology is finally catching up." />

        <Reveal delay={100}>
          <ol className="border-t border-line">
            {REASONS.map((reason, index) => (
              <li
                key={reason}
                className="flex items-baseline gap-5 border-b border-line py-5 sm:gap-7"
              >
                <span className="font-mono text-[11px] tracking-[0.16em] text-faint">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-pretty text-[15px] leading-relaxed text-muted sm:text-[16.5px]">
                  {reason}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  );
}

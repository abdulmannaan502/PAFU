import { CalendarCheck, CarFront, ShoppingBasket, UtensilsCrossed, Plane } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cx } from '../lib/cx';
import { Reveal } from './ui/Reveal';
import { Section, SectionHeading } from './ui/SectionHeading';

type UseCase = {
  category: string;
  quote: string;
  capabilities: string[];
  icon: LucideIcon;
  /** Column span on the 6-column desktop grid. */
  span: string;
};

const USE_CASES: UseCase[] = [
  {
    category: 'Mobility',
    quote: 'Get me to the airport by 7.',
    capabilities: ['ride booking', 'airport transfers', 'route planning'],
    icon: CarFront,
    span: 'lg:col-span-2',
  },
  {
    category: 'Commerce',
    quote: 'Get me a Sprite.',
    capabilities: ['groceries', 'beverages', 'everyday purchases'],
    icon: ShoppingBasket,
    span: 'lg:col-span-2',
  },
  {
    category: 'Food & Reservations',
    quote: 'Book dinner for two tomorrow at 8.',
    capabilities: ['restaurants', 'reservations', 'delivery'],
    icon: UtensilsCrossed,
    span: 'lg:col-span-2',
  },
  {
    category: 'Travel',
    quote: 'Plan everything I need for my trip tomorrow.',
    capabilities: ['travel planning', 'transport', 'reservations'],
    icon: Plane,
    span: 'lg:col-span-3',
  },
  {
    category: 'Personal Tasks',
    quote: 'Handle everything I need for tomorrow morning.',
    capabilities: ['scheduling', 'reminders', 'multi-step workflows'],
    icon: CalendarCheck,
    span: 'lg:col-span-3',
  },
];

export function UseCases() {
  return (
    <Section id="use-cases" aria-label="Use cases">
      <SectionHeading
        eyebrow="Product vision"
        title="If you can ask for it, PAFU should help get it done."
        lede="The areas PAFU is being designed for. These are intended future capabilities, not features available today."
      />

      <ul className="mt-14 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-6">
        {USE_CASES.map((useCase, index) => (
          <li key={useCase.category} className={cx('h-full', useCase.span)}>
            <Reveal delay={index * 70} className="h-full">
              <article
                className={cx(
                  'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-bg-elev/60 p-6 sm:p-7',
                  'transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:bg-surface/60',
                )}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-16 h-48 w-48 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-accent">
                    <useCase.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                    {useCase.category}
                  </h3>
                </div>

                <blockquote className="relative mt-6 text-[19px] leading-snug font-medium tracking-[-0.02em] text-ink sm:text-[21px]">
                  “{useCase.quote}”
                </blockquote>

                <div className="relative mt-auto pt-7">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                    Future capabilities
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {useCase.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="rounded-full border border-line bg-surface/60 px-3 py-1.5 text-[12px] text-muted"
                      >
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal delay={160}>
        <p className="mt-8 text-center font-mono text-[10.5px] tracking-[0.12em] text-faint uppercase">
          Planned capabilities — not currently available
        </p>
      </Reveal>
    </Section>
  );
}

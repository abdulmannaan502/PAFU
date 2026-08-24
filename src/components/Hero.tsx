import { ArrowRight } from 'lucide-react';
import { ChatPreview } from './ChatPreview';
import { Reveal } from './ui/Reveal';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-44">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="pafu-glow absolute inset-x-0 top-0 h-[760px]" />
        <div className="pafu-grid absolute inset-x-0 top-0 h-[760px] opacity-[0.5]" />
        <div className="drift absolute top-24 -left-32 h-[420px] w-[420px] rounded-full bg-violet/8 blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        {/* Copy */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elev/70 px-3 py-1.5 font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
              <span className="breathe h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Early stage · In development
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-7 text-[38px] leading-[1.04] font-semibold tracking-[-0.035em] text-ink sm:text-[56px] lg:text-[64px]">
              <span className="block">Tell PAFU what you want.</span>
              <span className="mt-1.5 block">PAFU gets it done.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="text-pretty mt-6 max-w-xl text-[16px] leading-relaxed text-muted sm:text-[18px]">
              Your personalized AI agent for getting things done across the services you already use.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#early-access"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[14.5px] font-semibold text-bg transition-all duration-200 hover:bg-white hover:shadow-[0_0_40px_-8px_rgba(109,139,255,0.55)]"
              >
                Join Early Access
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-6 py-3.5 text-[14.5px] font-medium text-ink transition-colors duration-200 hover:border-accent/50 hover:bg-surface"
              >
                See How It Works
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="mt-7 font-mono text-[11px] tracking-[0.14em] text-faint uppercase">
              The next generation of personal AI agents
            </p>
          </Reveal>
        </div>

        {/* Concept preview */}
        <Reveal delay={200} className="lg:pl-4">
          <ChatPreview />
        </Reveal>
      </div>
    </section>
  );
}

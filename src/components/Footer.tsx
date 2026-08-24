import { ArrowUpRight } from 'lucide-react';
import { Wordmark } from './ui/Logo';

const LINKS = [
  { label: 'How it works', href: '#how-it-works', external: false },
  { label: 'Vision', href: '#vision', external: false },
  { label: 'Early Access', href: '#early-access', external: false },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdulmannaan/', external: true },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Wordmark withSubtitle />
            <p className="text-pretty mt-6 max-w-xs text-[14px] leading-relaxed text-muted">
              Tell PAFU what you want. PAFU gets it done.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-col gap-3 sm:items-end">
              {LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="inline-flex items-center gap-1 text-[14px] text-muted transition-colors duration-200 hover:text-ink"
                  >
                    {link.label}
                    {link.external && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-[0.1em] text-faint">© 2026 PAFU</p>
          <p className="font-mono text-[10.5px] tracking-[0.1em] text-faint uppercase">
            Early-stage — product in development
          </p>
        </div>
      </div>
    </footer>
  );
}

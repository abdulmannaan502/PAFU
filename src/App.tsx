import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { CoreIdea } from './components/CoreIdea';
import { HowItWorks } from './components/HowItWorks';
import { UseCases } from './components/UseCases';
import { Personalization } from './components/Personalization';
import { Autonomy } from './components/Autonomy';
import { Technology } from './components/Technology';
import { Vision } from './components/Vision';
import { WhyNow } from './components/WhyNow';
import { EarlyAccess } from './components/EarlyAccess';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[14px] focus:font-medium focus:text-bg"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main">
        <Hero />
        <Problem />
        <CoreIdea />
        <HowItWorks />
        <UseCases />
        <Personalization />
        <Autonomy />
        <Technology />
        <Vision />
        <WhyNow />
        <EarlyAccess />
      </main>

      <Footer />
    </>
  );
}

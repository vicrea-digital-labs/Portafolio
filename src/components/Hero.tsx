import { ArrowUpRight } from 'lucide-react';
import type { LocaleContent, PortfolioProfile } from '../data/portfolio';

interface HeroProps {
  profile: PortfolioProfile;
  content: LocaleContent;
}

export function Hero({ profile, content }: HeroProps) {
  const { hero } = content;

  return (
    <section
      id="top"
      className="mx-auto max-w-[1160px] px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28 lg:px-12 lg:pt-28 lg:pb-32"
    >
      <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Dominant Column (Asymmetric Editorial Hero) */}
        <div className="lg:col-span-8">
          {/* Brand Motto Indicator with Perpetual Leaf Micro-Loop */}
          <div
            className="animate-reveal inline-flex items-center gap-2.5 rounded-full border border-zinc-900/10 bg-white px-3.5 py-1.5 dark:border-zinc-100/10 dark:bg-[#18181b]"
            style={{ animationDelay: '40ms' }}
          >
            <span className="relative flex h-2 w-2 items-center justify-center">
              <span className="animate-signal absolute inline-flex h-full w-full rounded-full bg-[#9a7b3e] dark:bg-[#d4b46a]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9a7b3e] dark:bg-[#d4b46a]" />
            </span>
            <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
              {hero.availability}
            </span>
          </div>

          {/* Fluid Display Headline */}
          <h1
            className="animate-reveal mt-8 max-w-[18ch] text-[clamp(2.35rem,5.2vw,4.35rem)] leading-[1.06] font-medium tracking-[-0.035em] text-zinc-900 dark:text-zinc-100"
            style={{ animationDelay: '110ms' }}
          >
            {hero.headlinePrefix}
            <span className="font-serif font-normal italic text-zinc-700 dark:text-zinc-300">
              {hero.headlineAccent}
            </span>
          </h1>

          {/* Concise Supporting Statement */}
          <p
            className="animate-reveal mt-7 max-w-[54ch] text-base leading-[1.68] text-zinc-600 sm:text-[1.0625rem] dark:text-zinc-400"
            style={{ animationDelay: '180ms' }}
          >
            {hero.subtitle}
          </p>

          {/* Single Restrained Primary CTA */}
          <div
            className="animate-reveal mt-10"
            style={{ animationDelay: '250ms' }}
          >
            <a
              href="#contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-zinc-900 px-7 text-sm font-medium text-[#faf9f6] transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 active:scale-[0.98] sm:w-auto dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            >
              <span>{hero.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
            </a>
          </div>
        </div>

        {/* Right Architectural Studio Metadata Column */}
        <aside
          aria-label="Studio overview"
          className="animate-reveal border-t border-zinc-900/10 pt-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-zinc-100/10"
          style={{ animationDelay: '220ms' }}
        >
          <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <dt className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase dark:text-zinc-500">
                {hero.facts.mottoLabel}
              </dt>
              <dd className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {hero.facts.mottoValue}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase dark:text-zinc-500">
                {hero.facts.focusLabel}
              </dt>
              <dd className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                {hero.facts.focusValue}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase dark:text-zinc-500">
                {hero.facts.languagesLabel}
              </dt>
              <dd className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                {hero.facts.languagesValue}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase dark:text-zinc-500">
                {hero.facts.emailLabel}
              </dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[32px] items-center font-mono text-xs text-zinc-800 underline decoration-zinc-900/25 underline-offset-4 transition-colors hover:text-[#9a7b3e] hover:decoration-[#9a7b3e] dark:text-zinc-200 dark:decoration-zinc-100/25 dark:hover:text-[#d4b46a] dark:hover:decoration-[#d4b46a]"
                >
                  {profile.email}
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

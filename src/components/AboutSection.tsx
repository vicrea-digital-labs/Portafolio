import type { LocaleContent, PortfolioProfile } from '../data/portfolio';

interface AboutSectionProps {
  profile: PortfolioProfile;
  content: LocaleContent;
}

export function AboutSection({ profile, content }: AboutSectionProps) {
  const { about } = content;

  return (
    <section
      id="about"
      className="border-t border-zinc-900/10 py-20 sm:py-28 dark:border-zinc-100/10"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Brand Identity Plaque & Section Header */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs text-zinc-500">
              {about.index}
            </span>
            <h2 className="mt-2 text-[clamp(1.65rem,2.8vw,2.35rem)] leading-[1.15] font-medium tracking-[-0.03em] text-zinc-900 dark:text-zinc-100">
              {about.title}
            </h2>

            {/* VICREA Digital Labs Brand Plaque */}
            <div className="mt-8 max-w-sm rounded-[1.25rem] border border-zinc-900/10 bg-white p-6 dark:border-zinc-100/10 dark:bg-[#18181b]">
              <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-900/8 bg-[#f4f3ef] px-5 py-8 text-center dark:border-zinc-100/8 dark:bg-[#141417]">
                <span className="text-2xl font-bold tracking-[0.14em] text-zinc-900 dark:text-zinc-100">
                  {profile.name}
                </span>
                <span className="mt-1 font-mono text-[11px] font-medium tracking-[0.22em] text-[#9a7b3e] uppercase dark:text-[#d4b46a]">
                  {profile.subname}
                </span>
                <span className="mt-5 font-serif text-xl italic text-zinc-800 dark:text-zinc-200">
                  {about.mottoLatin}
                </span>
                <span className="mt-1.5 font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
                  {about.mottoTranslation}
                </span>
              </div>

              <dl className="mt-5 divide-y divide-zinc-900/8 dark:divide-zinc-100/8">
                {about.ethosSteps.map((step) => (
                  <div
                    key={step.term}
                    className="flex items-baseline justify-between gap-4 py-2.5 text-xs"
                  >
                    <dt className="font-serif text-sm italic text-[#9a7b3e] dark:text-[#d4b46a]">
                      {step.term}
                    </dt>
                    <dd className="text-right text-zinc-600 dark:text-zinc-400">
                      {step.meaning}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Narrative & Our Services Column */}
          <div className="lg:col-span-7">
            <p className="max-w-[30ch] text-xl leading-[1.35] font-medium tracking-[-0.02em] text-zinc-900 sm:text-2xl dark:text-zinc-100">
              {about.lead}
            </p>

            <div className="mt-6 space-y-5">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-[65ch] text-base leading-[1.72] text-zinc-700 sm:text-[1.05rem] dark:text-zinc-300"
                >
                  {paragraph}
                </p>
              ))}
              <p className="max-w-[65ch] pt-1 text-base leading-[1.68] font-medium text-zinc-900 dark:text-zinc-100">
                {about.visionStatement}
              </p>
            </div>

            {/* Hairline-Divided Services */}
            <div className="mt-14">
              <h3 className="font-mono text-xs tracking-wider text-[#9a7b3e] uppercase dark:text-[#d4b46a]">
                {about.disciplinesHeading}
              </h3>

              <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
                {about.disciplines.map((discipline) => (
                  <div
                    key={discipline.title}
                    className="border-t border-zinc-900/10 pt-4 dark:border-zinc-100/10"
                  >
                    <h4 className="text-base font-medium tracking-[-0.015em] text-zinc-900 dark:text-zinc-100">
                      {discipline.title}
                    </h4>
                    <p className="mt-2 text-sm leading-[1.66] text-zinc-600 dark:text-zinc-400">
                      {discipline.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { LocaleContent } from '../data/portfolio';

interface ExperienceSectionProps {
  content: LocaleContent;
}

export function ExperienceSection({ content }: ExperienceSectionProps) {
  const { experience } = content;

  return (
    <section
      id="experience"
      className="border-t border-zinc-900/10 py-20 sm:py-28 dark:border-zinc-100/10"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-4 pb-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <span className="font-mono text-xs text-zinc-500">
              {experience.index}
            </span>
            <h2 className="mt-2 text-[clamp(1.65rem,2.8vw,2.35rem)] leading-[1.15] font-medium tracking-[-0.03em] text-zinc-900 dark:text-zinc-100">
              {experience.title}
            </h2>
          </div>
          <p className="max-w-[52ch] text-base leading-[1.65] text-zinc-600 md:col-span-7 dark:text-zinc-400">
            {experience.intro}
          </p>
        </div>

        <ol className="divide-y divide-zinc-900/10 border-y border-zinc-900/10 dark:divide-zinc-100/10 dark:border-zinc-100/10">
          {experience.items.map((item) => (
            <li
              key={`${item.period}-${item.role}`}
              className="grid grid-cols-1 gap-4 py-7 transition-colors md:grid-cols-12 md:gap-8 md:py-8"
            >
              <div className="font-mono text-xs text-zinc-500 md:col-span-3 md:pt-1">
                {item.period}
              </div>
              <div className="md:col-span-4">
                <h3 className="text-base font-medium tracking-[-0.015em] text-zinc-900 dark:text-zinc-100">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {item.organization}
                </p>
              </div>
              <p className="max-w-[56ch] text-sm leading-[1.68] text-zinc-600 md:col-span-5 dark:text-zinc-400">
                {item.summary}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

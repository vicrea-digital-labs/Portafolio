import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { LocaleContent, ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface WorkSectionProps {
  content: LocaleContent;
}

export function WorkSection({ content }: WorkSectionProps) {
  const { work } = content;
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );

  const selectedProject =
    work.items.find((item) => item.id === selectedProjectId) ?? null;

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProjectId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const [featured, second, third, fourth, fifth, sixth] = work.items;

  return (
    <section
      id="work"
      className="border-t border-zinc-900/10 py-20 sm:py-28 dark:border-zinc-100/10"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Section Header */}
        <div className="grid grid-cols-1 gap-4 pb-12 md:grid-cols-12 md:items-end md:pb-16">
          <div className="md:col-span-5">
            <span className="font-mono text-xs text-zinc-500">
              {work.index}
            </span>
            <h2 className="mt-2 text-[clamp(1.65rem,2.8vw,2.35rem)] leading-[1.15] font-medium tracking-[-0.03em] text-zinc-900 dark:text-zinc-100">
              {work.title}
            </h2>
          </div>
          <p className="max-w-[54ch] text-base leading-[1.65] text-zinc-600 md:col-span-7 dark:text-zinc-400">
            {work.intro}
          </p>
        </div>

        {/* Asymmetric Project Grid: 12-col split -> 7/5 pair -> 5/7 reversed pair */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 lg:gap-8">
          {featured && (
            <article className="card-elevate overflow-hidden rounded-[1.25rem] border border-zinc-900/10 bg-white p-5 sm:p-8 md:col-span-12 dark:border-zinc-100/10 dark:bg-[#18181b]">
              <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-8 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-7">
                  <ProjectVisual project={featured} featured />
                </div>
                <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-zinc-500">
                      <span>
                        {featured.index} · {featured.category}
                      </span>
                      <span>{featured.year}</span>
                    </div>
                    <h3 className="mt-4 text-2xl leading-[1.2] font-medium tracking-[-0.025em] text-zinc-900 dark:text-zinc-100">
                      {featured.title}
                    </h3>
                    <p className="mt-3.5 text-sm leading-[1.7] text-zinc-600 sm:text-[0.95rem] dark:text-zinc-400">
                      {featured.summary}
                    </p>
                  </div>

                  <div className="mt-8 space-y-5">
                    <ul className="flex flex-wrap gap-2">
                      {featured.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md bg-[#f4f3ef] px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:bg-[#222226] dark:text-zinc-300"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(featured.id)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-zinc-900 transition-colors hover:text-[#9a7b3e] dark:text-zinc-100 dark:hover:text-[#d4b46a]"
                    >
                      <span>{work.viewCaseLabel}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )}

          {[
            { project: second, span: 'md:col-span-7' },
            { project: third, span: 'md:col-span-5' },
            { project: fourth, span: fifth ? 'md:col-span-5' : 'md:col-span-12' },
            { project: fifth, span: 'md:col-span-7' },
          ].map(({ project, span }) => {
            if (!project) return null;

            return (
              <article
                key={project.id}
                className={`card-elevate flex flex-col justify-between rounded-[1.25rem] border border-zinc-900/10 bg-white p-6 sm:p-7 dark:border-zinc-100/10 dark:bg-[#18181b] ${span}`}
              >
                <div>
                  <ProjectVisual project={project} />

                  <div className="mt-6 flex items-center justify-between font-mono text-xs text-zinc-500">
                    <span>
                      {project.index} · {project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-3 text-xl leading-[1.24] font-medium tracking-[-0.02em] text-zinc-900 dark:text-zinc-100">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.68] text-zinc-600 dark:text-zinc-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-7 space-y-5">
                  <ul className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md bg-[#f4f3ef] px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:bg-[#222226] dark:text-zinc-300"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(project.id)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-zinc-900 transition-colors hover:text-[#9a7b3e] dark:text-zinc-100 dark:hover:text-[#d4b46a]"
                  >
                    <span>{work.viewCaseLabel}</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
              </article>
            );
          })}

          {sixth && (
            <article className="card-elevate overflow-hidden rounded-[1.25rem] border border-zinc-900/10 bg-white p-5 sm:p-8 md:col-span-12 dark:border-zinc-100/10 dark:bg-[#18181b]">
              <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-8 lg:grid-cols-12">
                <div className="order-2 flex min-w-0 flex-col justify-between lg:order-1 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-zinc-500">
                      <span>
                        {sixth.index} · {sixth.category}
                      </span>
                      <span>{sixth.year}</span>
                    </div>
                    <h3 className="mt-4 text-2xl leading-[1.2] font-medium tracking-[-0.025em] text-zinc-900 dark:text-zinc-100">
                      {sixth.title}
                    </h3>
                    <p className="mt-3.5 text-sm leading-[1.7] text-zinc-600 sm:text-[0.95rem] dark:text-zinc-400">
                      {sixth.summary}
                    </p>
                  </div>

                  <div className="mt-8 space-y-5">
                    <ul className="flex flex-wrap gap-2">
                      {sixth.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md bg-[#f4f3ef] px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:bg-[#222226] dark:text-zinc-300"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(sixth.id)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-zinc-900 transition-colors hover:text-[#9a7b3e] dark:text-zinc-100 dark:hover:text-[#d4b46a]"
                    >
                      <span>{work.viewCaseLabel}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>

                <div className="order-1 min-w-0 lg:order-2 lg:col-span-7">
                  <ProjectVisual project={sixth} featured />
                </div>
              </div>
            </article>
          )}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          workLabels={work}
          onClose={() => setSelectedProjectId(null)}
        />
      )}
    </section>
  );
}

interface ProjectModalProps {
  project: ProjectItem;
  workLabels: LocaleContent['work'];
  onClose: () => void;
}

function ProjectModal({ project, workLabels, onClose }: ProjectModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-zinc-950/50 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="my-auto max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-900/12 bg-[#faf9f6] p-6 shadow-2xl sm:p-8 dark:border-zinc-100/12 dark:bg-[#18181b]"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-zinc-500">
              {project.index} · {project.category}
            </span>
            <h3
              id="project-modal-title"
              className="mt-2 text-2xl leading-[1.2] font-medium tracking-[-0.025em] text-zinc-900 dark:text-zinc-100"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={workLabels.closeModalLabel}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-zinc-900/10 bg-white text-zinc-700 transition-colors hover:text-zinc-950 dark:border-zinc-100/10 dark:bg-[#222226] dark:text-zinc-300 dark:hover:text-zinc-100"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Visual Showcase inside Case Notes */}
        <div className="mt-6">
          {project.secondaryImageUrl && project.imageUrl ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="overflow-hidden rounded-xl border border-zinc-900/10 dark:border-zinc-100/10">
                <img
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-zinc-900/10 dark:border-zinc-100/10">
                <img
                  src={project.secondaryImageUrl}
                  alt={`${project.title} analytics`}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            </div>
          ) : (
            <ProjectVisual project={project} />
          )}
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-zinc-900/10 py-4 dark:border-zinc-100/10">
          <div>
            <dt className="font-mono text-[11px] text-zinc-500 uppercase">
              {workLabels.roleLabel}
            </dt>
            <dd className="mt-1 text-sm text-zinc-900 dark:text-zinc-100">
              {project.role}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] text-zinc-500 uppercase">
              {workLabels.yearLabel}
            </dt>
            <dd className="mt-1 font-mono text-sm text-zinc-900 dark:text-zinc-100">
              {project.year}
            </dd>
          </div>
        </dl>

        <p className="mt-6 text-base leading-[1.7] text-zinc-700 dark:text-zinc-300">
          {project.details}
        </p>

        {project.highlights.length > 0 && (
          <div className="mt-6">
            <h4 className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
              {workLabels.highlightsLabel}
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-[1.6] text-zinc-600 dark:text-zinc-400"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7b3e] dark:text-[#d4b46a]"
                    strokeWidth={1.75}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-[#f4f3ef] px-2.5 py-1 font-mono text-xs text-zinc-700 dark:bg-[#222226] dark:text-zinc-300"
            >
              {tag}
            </li>
          ))}
        </ul>

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-zinc-900 px-5 text-sm font-medium text-[#faf9f6] transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950"
              >
                <span>{workLabels.liveLinkLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-900/15 px-5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-900/35 dark:border-zinc-100/15 dark:text-zinc-100"
              >
                <span>{workLabels.repoLinkLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

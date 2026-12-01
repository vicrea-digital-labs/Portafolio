import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
  featured?: boolean;
}

/**
 * Displays high-resolution project screenshots inside clean 16:10 architectural frames.
 */
export function ProjectVisual({ project, featured = false }: ProjectVisualProps) {
  if (!project.imageUrl) {
    return null;
  }

  return (
    <div
      className={`group relative w-full max-w-full overflow-hidden rounded-xl border border-zinc-900/10 bg-[#f4f3ef] aspect-[16/10] dark:border-zinc-100/10 dark:bg-[#141417] ${
        featured ? 'lg:h-full lg:min-h-[260px]' : ''
      }`}
    >
      <img
        src={project.imageUrl}
        alt={project.imageAlt}
        loading="lazy"
        className="block h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}

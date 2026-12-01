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
      className={`group relative overflow-hidden rounded-xl border border-zinc-900/10 bg-[#f4f3ef] dark:border-zinc-100/10 dark:bg-[#141417] ${
        featured ? 'aspect-[16/10] h-full min-h-[260px]' : 'aspect-[16/10]'
      }`}
    >
      <img
        src={project.imageUrl}
        alt={project.imageAlt}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}

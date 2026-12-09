import type { Project } from '@/lib/projects'
import { cn } from '@/lib/utils'

export function ProjectMedia({ project, className, priority = false, eager = false }: { project: Project; className?: string; priority?: boolean; eager?: boolean }) {
  const lapMetric = project.slug === 'f1-pace-predictor' && project.metrics.find(({ label }) => label === 'Bahrain test RMSE')

  return (
    <div className={cn('relative isolate overflow-hidden bg-muted', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.image.src}
        alt={project.image.alt}
        loading={priority || eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        className="absolute inset-0 size-full object-cover"
      />
      {lapMetric && (
        <span aria-hidden="true" className="absolute bottom-3 right-3 hidden rounded-md border-2 border-foreground bg-card px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase shadow-brutal-sm md:block">
          {lapMetric.value} · {lapMetric.label}
        </span>
      )}
    </div>
  )
}

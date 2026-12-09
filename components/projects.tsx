'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import { getProjectSource, getProjectUrl, projects, type Project } from '@/lib/projects'
import { cn } from '@/lib/utils'
import { ProjectMedia } from './project-media'
import styles from './projects.module.css'

const previewCount = 2
const projectCount = projects.length
const projectEnd = previewCount + projectCount
const slides = [...projects.slice(-previewCount), ...projects, ...projects.slice(0, previewCount)]

function getProjectIndex(slide: number) {
  return (slide - previewCount + projectCount) % projectCount
}

function getSlideOffset(track: HTMLDivElement, index: number) {
  const slide = track.children[index] as HTMLElement
  return slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2
}

function getClosestSlide(track: HTMLDivElement) {
  const firstOffset = getSlideOffset(track, 0)
  const step = getSlideOffset(track, 1) - firstOffset
  return Math.min(slides.length - 1, Math.max(0, Math.round((track.scrollLeft - firstOffset) / step)))
}

export function Projects() {
  const trackRef = useRef<HTMLDivElement>(null)
  const targetSlide = useRef<number | null>(null)
  const [activeProject, setActiveProject] = useState(0)

  useLayoutEffect(() => {
    const track = trackRef.current!
    track.scrollTo({ left: getSlideOffset(track, previewCount), behavior: 'instant' })

    function settle() {
      targetSlide.current = null
      const index = getClosestSlide(track)
      const projectIndex = getProjectIndex(index)
      const realIndex = previewCount + projectIndex
      setActiveProject(projectIndex)

      if (index !== realIndex) {
        track.scrollTo({ left: getSlideOffset(track, realIndex), behavior: 'instant' })
      }
    }

    track.addEventListener('scrollend', settle)
    return () => track.removeEventListener('scrollend', settle)
  }, [])

  function move(direction: -1 | 1) {
    const track = trackRef.current!
    const index = targetSlide.current ?? getClosestSlide(track)
    const next = index + direction

    // Finish at the requested project if another press interrupts a scroll.
    if (targetSlide.current !== null || next < previewCount - 1 || next > projectEnd) {
      const projectIndex = getProjectIndex(next)
      const realIndex = previewCount + projectIndex
      targetSlide.current = null
      setActiveProject(projectIndex)
      track.scrollTo({ left: getSlideOffset(track, realIndex), behavior: 'instant' })
      return
    }

    targetSlide.current = next
    track.scrollTo({ left: getSlideOffset(track, next) })
  }

  return (
    <section aria-labelledby="projects-heading" className="pb-20 pt-8 md:pb-24 md:pt-12">
      <div className="mx-auto mb-2 flex w-[calc(100%_-_3rem)] max-w-[55rem] items-center justify-between gap-3 sm:items-end">
        <div>
          <h2 id="projects-heading" className="text-2xl font-bold tracking-tighter sm:text-5xl">
            Featured Projects<span className="text-secondary">.</span>
          </h2>
          <p className="mt-1 hidden font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:block">
            Agentic AI, applied ML, and data engineering.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          {([
            { direction: -1, label: 'Previous project', Icon: ArrowLeft },
            { direction: 1, label: 'Next project', Icon: ArrowRight },
          ] as const).map(({ direction, label, Icon }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-controls="project-carousel"
              onClick={() => move(direction)}
              className="grid size-11 cursor-pointer place-items-center rounded-md border-2 border-foreground bg-card shadow-brutal-sm hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
            >
              <Icon className="size-5" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      <p id="project-scroll-hint" className="sr-only">
        Scroll sideways or use the arrow keys to browse projects.
      </p>
      <p className="sr-only" aria-live="polite">Project {activeProject + 1} of {projectCount}: {projects[activeProject].title}</p>
      <div className={styles.carousel}>
        <div
          ref={trackRef}
          id="project-carousel"
          role="region"
          aria-label="Projects carousel"
          aria-describedby="project-scroll-hint"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

            event.preventDefault()
            move(event.key === 'ArrowLeft' ? -1 : 1)
          }}
          className="relative flex snap-x snap-mandatory items-start gap-3 overflow-x-auto overscroll-x-contain pb-4 pt-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground motion-safe:scroll-smooth md:items-stretch md:gap-5"
        >
          {slides.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              position={getProjectIndex(index) + 1}
              preview={index < previewCount || index >= projectEnd}
            />
          ))}
        </div>
        <div aria-hidden="true" className={cn(styles.edge, styles.left)} />
        <div aria-hidden="true" className={cn(styles.edge, styles.right)} />
      </div>
    </section>
  )
}

function ProjectCard({ project, position, preview }: { project: Project; position: number; preview: boolean }) {
  const linkClass = 'flex min-h-11 flex-1 items-center justify-center gap-1 px-1 py-2 text-center text-[11px] font-bold transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current sm:text-xs'

  return (
    <article
      inert={preview}
      className="group flex w-(--project-card-width) min-w-0 shrink-0 snap-center flex-col overflow-hidden rounded-xl border-2 border-foreground bg-card shadow-brutal md:flex-row"
    >
      <div className="flex flex-col p-3.5 sm:p-5 md:w-[60%] lg:p-6">
        <div className="mb-2 flex items-start justify-between gap-3">
          <span
            className={cn('rounded-md border-2 border-foreground px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider motion-safe:transition-transform motion-safe:group-hover:rotate-2', position % 2 ? 'bg-primary' : 'bg-foreground text-background')}
          >
            {project.category}
          </span>
          <span className="font-mono text-xl font-bold leading-none text-muted-foreground/50">
            {String(position).padStart(2, '0')}
          </span>
        </div>

        <h3 className="mb-2 text-2xl font-bold tracking-tight sm:text-3xl">
          {project.title}
        </h3>
        <p className="mb-2 text-sm leading-[1.2rem] text-muted-foreground sm:mb-3 sm:leading-5">
          {project.summary}
        </p>

        <div className="hidden flex-1 md:block">
          <ProjectNotes project={project} />
        </div>
        <details className="md:hidden">
          <summary className="cursor-pointer py-1 font-mono text-[11px] font-bold uppercase tracking-wider">
            Problem and architecture
          </summary>
          <div className="pt-2">
            <ProjectNotes project={project} />
          </div>
        </details>

        <dl className="mt-3 grid grid-cols-3 gap-2 border-t-2 border-foreground/10 pt-2 sm:mt-4 sm:pt-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="flex min-w-0 flex-col-reverse justify-end">
              <dt className="font-mono text-[10px] font-bold uppercase leading-tight text-muted-foreground">
                {metric.label}
              </dt>
              <dd className="text-lg font-black leading-tight sm:text-xl">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-2 flex flex-wrap gap-x-1 gap-y-1.5 sm:mt-3 sm:gap-x-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border-2 border-foreground bg-card px-1 py-0.5 font-mono text-[10px] font-semibold shadow-brutal-sm sm:px-1.5"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-1 flex-col border-t-2 border-foreground bg-foreground md:w-[40%] md:border-l-2 md:border-t-0">
        <ProjectMedia project={project} eager={position === 1 && !preview} className="min-h-18 flex-1 sm:min-h-32 md:min-h-0" />

        <div className="flex divide-x-2 divide-foreground border-t-2 border-foreground bg-card">
          {project.link && (
            <a href={project.link.url} target="_blank" rel="noreferrer" className={linkClass}>
              <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" /> {project.link.label}
            </a>
          )}
          <a
            href={getProjectSource(project)}
            target="_blank"
            rel="noreferrer"
            className={cn(linkClass, 'bg-primary')}
          >
            <svg aria-hidden="true" className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
            View Source
          </a>
          <Link href={getProjectUrl(project)} className={linkClass}>
            Deep Dive <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}

function ProjectNotes({ project }: { project: Project }) {
  return (
    <div className="space-y-3">
      <div>
        <h4 className="mb-1 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider">
          <span className="size-2 rounded-full bg-secondary" /> The Problem
        </h4>
        <p className="ml-1 border-l-2 border-foreground/20 pl-3 text-xs leading-5 text-muted-foreground">
          {project.problem}
        </p>
      </div>
      <div>
        <h4 className="mb-1 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider">
          <span className="size-2 rounded-full bg-primary" /> Architecture Decisions
        </h4>
        <p className="ml-1 border-l-2 border-foreground/20 pl-3 text-xs leading-5 text-muted-foreground">
          {project.approach}
        </p>
      </div>
    </div>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { ProjectMedia } from '@/components/project-media'
import { caseStudies, type ProjectSlug } from '@/lib/case-studies'
import { getProjectSource, getProjectUrl, projects } from '@/lib/projects'
import { cn } from '@/lib/utils'

type Props = { params: Promise<{ slug: string }> }

const diagramColors = {
  'cross-chain-crypto-risk': 'bg-[#e6f5b6]',
  'nyaya-ai': 'bg-[#ffe4b3]',
  poetrydna: 'bg-[#ebdffc]',
  sage: 'bg-[#d5f4e5]',
  'flight-delay-prediction': 'bg-[#d8effe]',
  'azure-audio-analytics': 'bg-[#dfe4ff]',
  'f1-pace-predictor': 'bg-[#ffdbd6]',
} satisfies Record<ProjectSlug, string>

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) return {}

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: getProjectUrl(project) },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const index = projects.findIndex((item) => item.slug === slug)
  const project = projects[index]
  if (!project) notFound()

  const source = getProjectSource(project)
  const study = caseStudies[project.slug]
  const nextProject = projects[(index + 1) % projects.length]
  const actionClass = 'inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-foreground px-4 py-2 text-sm font-bold shadow-brutal-sm transition-colors hover:bg-foreground hover:text-background'

  return (
    <main className="min-h-screen px-5 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <Link href="/#projects" className="mb-7 inline-flex items-center gap-2 rounded-md border-2 border-foreground bg-card px-3 py-2 text-sm font-bold shadow-brutal-sm hover:bg-primary">
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to Projects
        </Link>

        <div className="grid overflow-hidden rounded-2xl border-2 border-foreground bg-card shadow-brutal md:grid-cols-[3fr_2fr]">
          <div className="p-6 sm:p-9">
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">{project.category}</p>
            <h1 className="text-balance text-4xl font-bold leading-none tracking-tighter sm:text-6xl">{project.title.replace(/\.$/, '')}<span className="text-secondary">.</span></h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={source} target="_blank" rel="noreferrer" className={cn(actionClass, 'bg-primary')}>
                View Source <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              {project.link && (
                <a href={project.link.url} target="_blank" rel="noreferrer" className={actionClass}>
                  {project.link.label} <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
          <ProjectMedia project={project} priority className="min-h-48 border-t-2 border-foreground md:border-l-2 md:border-t-0" />
        </div>

        <dl className="mt-8 grid grid-cols-3 divide-x-2 divide-foreground overflow-hidden rounded-xl border-2 border-foreground bg-card shadow-brutal-sm">
          {project.metrics.map(({ label, value }) => (
            <div key={label} className="flex flex-col-reverse justify-end p-3 sm:p-5">
              <dt className="mt-1 text-pretty font-mono text-[10px] font-bold uppercase text-muted-foreground sm:text-xs">{label}</dt>
              <dd className="text-xl font-black tracking-tight sm:text-3xl">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
          <article className="min-w-0 space-y-8 rounded-xl border-2 border-foreground bg-card p-4 shadow-brutal sm:p-8">
            <section id="problem" className="scroll-mt-8">
              <h2 className="text-balance text-3xl font-black leading-tight tracking-tight sm:text-4xl">{study.question}</h2>
              <p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">{study.context}</p>
            </section>

            <section id="architecture" className="scroll-mt-8" aria-labelledby="architecture-heading">
              <h2 id="architecture-heading" className="text-2xl font-bold tracking-tight">System architecture</h2>
              <figure className={cn('mt-3 overflow-hidden rounded-lg border-2 border-foreground text-black shadow-brutal-sm', diagramColors[project.slug])}>
                <div role="region" aria-label="ASCII system diagram" aria-describedby="diagram-summary" tabIndex={0} className="overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground">
                  <pre aria-hidden="true" className="mx-auto w-max px-3 py-5 font-mono text-[clamp(10px,2.6vw,13px)] font-medium leading-[1.5] sm:px-5"><code>{study.diagram}</code></pre>
                </div>
                <figcaption id="diagram-summary" className="border-t-2 border-foreground bg-[#fffaf1] px-3 py-3 text-sm leading-relaxed sm:px-5">{study.diagramSummary}</figcaption>
              </figure>
            </section>

            <section id="decisions" className="scroll-mt-8" aria-labelledby="decisions-heading">
              <h2 id="decisions-heading" className="text-2xl font-bold tracking-tight">Engineering decisions</h2>
              <div className="mt-4 space-y-4">
                {study.decisions.map(({ title, body }) => (
                  <div key={title} className="border-l-4 border-secondary pl-3 sm:pl-4">
                    <h3 className="text-lg font-bold leading-tight">{title}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted-foreground">{body}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="evidence" className="scroll-mt-8" aria-labelledby="evidence-heading">
              <h2 id="evidence-heading" className="text-2xl font-bold tracking-tight">{study.evidence.title}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{study.evidence.description}</p>
              <div className="mt-4 overflow-x-auto rounded-lg border-2 border-foreground">
                <table aria-labelledby="evidence-heading" className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b-2 border-foreground bg-[#ffd4b1]">
                    <tr>{study.evidence.columns.map((label) => <th key={label} scope="col" className="px-2.5 py-2.5 font-bold sm:px-4">{label}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-foreground/25">
                    {study.evidence.rows.map(([label, first, second]) => (
                      <tr key={`${label}-${first}`}>
                        <th scope="row" className="px-2.5 py-2.5 font-bold sm:px-4">{label}</th>
                        <td className="px-2.5 py-2.5 sm:px-4">{first}</td>
                        <td className="px-2.5 py-2.5 sm:px-4">{second}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 rounded-lg border-2 border-foreground bg-[#fff2d2] px-3 py-3 text-sm leading-relaxed sm:px-4">{study.evidence.takeaway}</p>
            </section>
          </article>

          <aside className="rounded-xl border-2 border-foreground bg-card p-5 shadow-brutal lg:sticky lg:top-6">
            <nav aria-label="In this case study" className="mb-6 border-b-2 border-dashed border-foreground/30 pb-5">
              <h2 className="text-xl font-bold">On this page</h2>
              <ul className="mt-3 space-y-2 text-sm font-bold">
                <li><a href="#problem" className="underline-offset-4 hover:underline">Problem</a></li>
                <li><a href="#architecture" className="underline-offset-4 hover:underline">Architecture</a></li>
                <li><a href="#decisions" className="underline-offset-4 hover:underline">Engineering decisions</a></li>
                <li><a href="#evidence" className="underline-offset-4 hover:underline">Evaluation and tradeoffs</a></li>
              </ul>
            </nav>
            <h2 className="text-xl font-bold">Tech stack</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((skill) => (
                <li key={skill} className="rounded-md border-2 border-foreground bg-background px-2.5 py-1 font-mono text-xs font-bold">{skill}</li>
              ))}
            </ul>
            <h2 className="mt-6 text-xl font-bold">Project documentation</h2>
            <ul className="mt-2 space-y-2">
              {[{ label: 'GitHub README', url: `${source}#readme` }, ...(project.references ?? [])].map(({ label, url }) => (
                <li key={url}><a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-bold underline underline-offset-4 hover:decoration-secondary">
                  {label} <ArrowUpRight className="size-4" aria-hidden="true" />
                </a></li>
              ))}
            </ul>
          </aside>
        </div>
        <nav aria-label="More projects" className="mt-8 flex flex-wrap gap-3">
          <Link href="/#projects" className={cn(actionClass, 'bg-card')}><ArrowLeft className="size-4" aria-hidden="true" /> All projects</Link>
          <Link href={getProjectUrl(nextProject)} className={cn(actionClass, 'bg-primary')}>Next: {nextProject.title} <ArrowRight className="size-4 shrink-0" aria-hidden="true" /></Link>
        </nav>
      </div>
    </main>
  )
}

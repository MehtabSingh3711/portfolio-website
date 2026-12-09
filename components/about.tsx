import { Brain, GraduationCap, MapPin, Network, Search, Workflow } from 'lucide-react'
import { profile } from '@/lib/profile'

const focus = [
  {
    Icon: Search,
    title: 'Retrieval and agents',
    text: 'Nyaya AI retrieves passages from Indian statutes and cites the evidence behind its answers. S.A.G.E. uses LangGraph to plan, retrieve, and check source-grounded study notes.',
  },
  {
    Icon: Network,
    title: 'Applied machine learning',
    text: 'My projects include graph models for wallet-risk ranking and PoetryDNA, which combines a neural classifier with linguistic features to attribute poetry and explain its predictions.',
  },
  {
    Icon: Workflow,
    title: 'Data and deployment',
    text: 'I build the parts that make a model usable, from data pipelines and tracked experiments to FastAPI services, cloud processing, and interactive dashboards.',
  },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-12 px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold tracking-tighter sm:text-6xl">About<span className="text-secondary">.</span></h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-[6fr_5fr]">
          <article className="flex flex-col justify-between rounded-xl border-2 border-foreground bg-card p-6 shadow-brutal md:p-8">
            <div className="space-y-4 text-base leading-relaxed sm:text-lg">
              <p>
                I’m Mehtab Singh, a computer science student from <strong>{profile.location}</strong>. At {profile.education.university}, I specialize in {profile.education.specialization} and have a {profile.education.cgpa}/10 CGPA.
              </p>
              <p>
                At Futurense Technologies, I worked on two different problems. As a data intern, I traced the marketing funnel from first click to enrollment. As an AI/ML intern, I built Nyaya AI so readers could inspect the source behind a contract finding or a legal answer.
              </p>
              <p>
                I’m interested in the engineering choices that make a prediction useful. I track model comparisons in MLflow, test performance on the cases that matter to users, and build interfaces that show the evidence and uncertainty behind the output.
              </p>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              <li className="inline-flex items-center gap-2 rounded-md border-2 border-foreground px-3 py-1.5 text-sm font-bold"><MapPin className="size-4" aria-hidden="true" /> {profile.location}</li>
              <li className="inline-flex items-center gap-2 rounded-md border-2 border-foreground px-3 py-1.5 text-sm font-bold"><GraduationCap className="size-4" aria-hidden="true" /> {profile.education.cgpa}/10 CGPA</li>
            </ul>
          </article>

          <article className="rounded-xl border-2 border-foreground bg-primary p-6 shadow-brutal md:p-8">
            <h3 className="flex items-center gap-3 text-xl font-bold">
              <span className="grid size-10 place-items-center rounded-md border-2 border-foreground bg-card"><Brain className="size-5" aria-hidden="true" /></span>
              What I build
            </h3>
            <ul className="mt-5 space-y-4">
              {focus.map(({ Icon, title, text }) => (
                <li key={title} className="flex gap-3">
                  <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                  <div><h4 className="font-bold">{title}</h4><p className="mt-1 text-sm leading-relaxed text-foreground/85">{text}</p></div>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

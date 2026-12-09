import { ArrowUpRight, BriefcaseBusiness, GraduationCap } from 'lucide-react'
import { profile } from '@/lib/profile'

const experience = [
  {
    title: 'AI/ML Intern',
    organization: 'Futurense Technologies',
    period: 'Jun 2026 – Jul 2026',
    description: 'Built Nyaya AI, a contract review and legal research application. Indexed 33,603 statutory sections, implemented hybrid retrieval and a three-provider fallback, and streamed clause-level findings from FastAPI to Next.js.',
    credential: 'https://drive.google.com/file/d/16fAkYJSil6jNu7mwYMsBcRTKZdCNHFgr/view?usp=sharing',
  },
  {
    title: 'Data Intern',
    organization: 'Futurense Technologies',
    period: 'Jun 2025 – Aug 2025',
    description: 'Analyzed five marketing datasets and built a six-page Power BI dashboard. Found a 99% drop-off between leads and applications, and recommended evaluating campaigns by cost per enrollment.',
    credential: 'https://drive.google.com/file/d/1sLsYkCteqgu7NgiD3GzvXFVioJHpwU_y/view?usp=sharing',
  },
]

const education = [
  {
    title: profile.education.degree,
    organization: profile.education.university,
    location: 'Phagwara, Punjab',
    period: 'Aug 2023 – Jul 2027 (expected)',
    cgpa: profile.education.cgpa,
    specialization: profile.education.specialization,
  },
  {
    title: 'Intermediate',
    organization: 'Vashist Public School',
    location: 'Behdala, Himachal Pradesh',
    period: 'Apr 2022 – Mar 2023',
    cgpa: '7.9',
  },
  {
    title: 'Matriculation',
    organization: 'Dikshant Global School',
    location: 'Zirakpur, Punjab',
    period: 'Apr 2020 – Mar 2021',
    cgpa: '8.8',
  },
]

export function Timeline() {
  return (
    <section id="experience" className="scroll-mt-12 bg-[#F6F5F0] px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold tracking-tighter sm:text-6xl">Experience &amp; Education<span className="text-secondary">.</span></h2>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[6fr_5fr]">
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold"><BriefcaseBusiness className="size-5" aria-hidden="true" /> Internships</h3>
            <ol className="space-y-5">
              {experience.map((entry) => (
                <li key={entry.title} className="rounded-xl border-2 border-foreground bg-card p-5 shadow-brutal sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="text-2xl font-bold tracking-tight">{entry.title}</h4>
                    <span className="rounded-md border-2 border-foreground bg-primary px-2 py-1 font-mono text-[11px] font-bold">{entry.period}</span>
                  </div>
                  <p className="mt-1 text-sm font-bold">{entry.organization}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{entry.description}</p>
                  <a href={entry.credential} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-bold underline underline-offset-4 hover:decoration-secondary">
                    Internship certificate <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold"><GraduationCap className="size-5" aria-hidden="true" /> Education</h3>
            <ol className="divide-y-2 divide-foreground overflow-hidden rounded-xl border-2 border-foreground bg-card shadow-brutal">
              {education.map((entry) => (
                <li key={entry.organization} className="p-5 sm:p-6">
                  <p className="font-mono text-[11px] font-bold uppercase text-muted-foreground">{entry.period} · {entry.location}</p>
                  <h4 className="mt-2 text-xl font-bold tracking-tight">{entry.title}</h4>
                  <p className="mt-1 text-sm">{entry.organization}</p>
                  {entry.specialization && <p className="mt-1 text-sm text-muted-foreground">{entry.specialization}</p>}
                  <p className="mt-2 text-sm font-bold">CGPA {entry.cgpa}/10</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

import { ArrowUpRight } from 'lucide-react'
import { certifications } from '@/lib/profile'

function IssuerLogo({ issuer }: { issuer: string }) {
  if (issuer === 'Microsoft') {
    return (
      <span className="inline-flex items-center gap-2 text-[27px] font-semibold leading-none tracking-[-0.045em] text-[#444]">
        <svg viewBox="0 0 22 22" className="size-7" aria-hidden="true">
          <path fill="#f25022" d="M0 0h10.5v10.5H0z" />
          <path fill="#7fba00" d="M11.5 0H22v10.5H11.5z" />
          <path fill="#00a4ef" d="M0 11.5h10.5V22H0z" />
          <path fill="#ffb900" d="M11.5 11.5H22V22H11.5z" />
        </svg>
        Microsoft
      </span>
    )
  }

  return (
    <svg viewBox="0 0 231 30" className="w-40 max-w-full fill-[#C74634]" role="img" aria-label={issuer}>
      <path d="M99.61,19.52h15.24l-8.05-13L92,30H85.27l18-28.17a4.29,4.29,0,0,1,7-.05L128.32,30h-6.73l-3.17-5.25H103l-3.36-5.23m69.93,5.23V0.28h-5.72V27.16a2.76,2.76,0,0,0,.85,2,2.89,2.89,0,0,0,2.08.87h26l3.39-5.25H169.54M75,20.38A10,10,0,0,0,75,.28H50V30h5.71V5.54H74.65a4.81,4.81,0,0,1,0,9.62H58.54L75.6,30h8.29L72.43,20.38H75M14.88,30H32.15a14.86,14.86,0,0,0,0-29.71H14.88a14.86,14.86,0,1,0,0,29.71m16.88-5.23H15.26a9.62,9.62,0,0,1,0-19.23h16.5a9.62,9.62,0,1,1,0,19.23M140.25,30h17.63l3.34-5.23H140.64a9.62,9.62,0,1,1,0-19.23h16.75l3.38-5.25H140.25a14.86,14.86,0,1,0,0,29.71m69.87-5.23a9.62,9.62,0,0,1-9.26-7h24.42l3.36-5.24H200.86a9.61,9.61,0,0,1,9.26-7h16.76l3.35-5.25h-20.5a14.86,14.86,0,0,0,0,29.71h17.63l3.35-5.23h-20.6" />
    </svg>
  )
}

const cardColors = ['bg-[#ffda91]', 'bg-[#ffb6d8]', 'bg-[#a8d9ff]']

export default function Certificates() {
  return (
    <section id="certificates" className="scroll-mt-12 border-t-2 border-foreground bg-[#fffaf1] px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold tracking-tighter sm:text-6xl">Certifications<span className="text-secondary">.</span></h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {certifications.map(({ title, issuer, date, url }, index) => (
            <li key={title}>
              <a href={url} target="_blank" rel="noreferrer" aria-label={`View credential for ${title}, ${date}`}
                className={`group flex h-full flex-col overflow-hidden rounded-xl border-[3px] border-foreground shadow-brutal outline-offset-4 motion-safe:transition-transform motion-safe:hover:-translate-y-1 ${cardColors[index]}`}>
                <div className="flex h-20 items-center border-b-2 border-foreground bg-white px-5 lg:px-6">
                  <IssuerLogo issuer={issuer} />
                </div>
                <div className="flex flex-1 flex-col p-5 lg:p-6">
                  <h3 className="mb-7 text-balance text-xl font-bold leading-snug tracking-tight lg:text-2xl">{title}</h3>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t-2 border-dashed border-foreground/40 pt-4">
                    <span className="font-mono text-[11px] font-bold uppercase">{date}</span>
                    <span className="inline-flex items-center gap-1 text-sm font-bold underline-offset-4 group-hover:underline">
                      View credential <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

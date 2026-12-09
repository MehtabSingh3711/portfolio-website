'use client'

import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { useSyncExternalStore } from 'react'
import { TypeAnimation } from 'react-type-animation'
import { profile } from '@/lib/profile'

const motionPreference = '(prefers-reduced-motion: reduce)'

function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(motionPreference)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export default function NeoBrutalistHero() {
  const reduceMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(motionPreference).matches,
    () => false,
  )

  return (
    <section className="relative isolate overflow-hidden bg-[#F6F5F0] px-6 pt-28 sm:px-10 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1111_1px,transparent_1px),linear-gradient(to_bottom,#1111_1px,transparent_1px)] [background-size:40px_40px]" />
      <div className="mx-auto grid max-w-6xl items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-6">
        <div className="self-center lg:py-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-md border-2 border-foreground bg-card px-3 py-1.5 font-mono text-xs font-bold shadow-brutal-sm">
            <MapPin className="size-4" aria-hidden="true" /> {profile.location}
          </div>
          <h1 className="text-[clamp(2.6rem,12vw,6.5rem)] font-bold leading-[0.96] tracking-[-0.065em] lg:text-[clamp(5rem,7vw,6.5rem)]">
            {profile.name}<span className="text-secondary">.</span>
          </h1>
          <p className="mt-5 inline-flex min-h-11 w-[min(100%,17rem)] items-center border-2 border-foreground bg-primary px-3 py-2 font-mono text-lg font-bold uppercase tracking-wide shadow-brutal-sm sm:min-h-14 sm:text-2xl">
            <span className="sr-only">AI Engineer, ML Engineer, and Data Analyst</span>
            <span aria-hidden="true">
              {reduceMotion ? 'AI Engineer' : (
                <TypeAnimation sequence={['AI Engineer', 2100, 'ML Engineer', 2100, 'Data Analyst', 2100]} preRenderFirstString speed={50} repeat={Infinity} />
              )}
            </span>
          </p>
          <p className="mt-6 max-w-[32rem] text-lg font-medium leading-relaxed text-muted-foreground sm:text-xl">
            I build AI tools that show their work, from legal assistants that cite Indian law to models that explain how they recognize a poet’s voice.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-foreground bg-foreground px-4 py-2 font-bold text-background shadow-brutal-sm hover:bg-primary hover:text-foreground">
              View Projects <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-foreground bg-card px-4 py-2 font-bold shadow-brutal-sm hover:bg-primary">
              Resume <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="inline-flex min-h-11 items-center px-2 font-bold underline decoration-2 underline-offset-4 hover:decoration-secondary">
              Contact
            </a>
          </div>
        </div>

        <div className="relative isolate mx-auto w-full max-w-[24rem] lg:max-w-[34rem]">
          <div aria-hidden="true" className="absolute left-0 top-[12%] -z-10 aspect-square w-[76%] rounded-full border-[3px] border-foreground bg-[#ff91d7]" />
          <div aria-hidden="true" className="absolute -bottom-[12%] right-0 -z-10 h-[74%] w-[65%] rotate-12 border-[3px] border-foreground bg-primary" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mehtab-woodland-pine-ridge.webp" alt="Painted portrait of Mehtab Singh with pine branches and mossy rock" width={1086} height={1448} fetchPriority="high" className="relative block aspect-[4/5] max-h-[72svh] w-full object-contain object-bottom drop-shadow-[5px_2px_0_#151515]" />
        </div>
      </div>
    </section>
  )
}

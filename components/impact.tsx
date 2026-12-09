import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/lib/profile'

const facts = [
  { value: 'B.Tech', label: 'Computer Science', note: profile.education.specialization },
  { value: profile.education.cgpa, label: 'CGPA / 10', note: profile.education.university },
  { value: '2', label: 'Internships', note: 'AI/ML and data at Futurense Technologies' },
  { value: '400+', label: 'DSA problems solved', note: 'LeetCode and GeeksforGeeks', url: profile.codolio },
]

export function Impact() {
  return (
    <section id="impact" className="scroll-mt-12 border-y-2 border-foreground bg-foreground px-5 py-20 text-background md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold tracking-tighter sm:text-6xl">Quick Profile<span className="text-[#ffba84]">.</span></h2>
        <dl className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ value, label, note, url }, i) => (
            <div key={label} className={`flex flex-col rounded-xl border-2 border-background p-6 ${i % 2 === 0 ? 'bg-[#ffba84] text-foreground' : ''}`}>
              <dt className="order-2 mt-2 text-sm font-bold">{label}</dt>
              <dd className="order-1 text-4xl font-black tracking-tight">{value}</dd>
              <dd className="order-3 mt-3 text-sm">
                {url ? <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">{note}<ArrowUpRight className="size-3.5" aria-hidden="true" /></a> : note}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-3xl leading-relaxed text-background/90">
          For my capstone, I asked what changes when an analyst can review <strong className="text-[#ffba84]">20, 100, or 500 wallets</strong>. Each review budget surfaces a different tradeoff between finding more known phishing wallets and keeping the queue manageable.{' '}
          <Link href="/projects/cross-chain-crypto-risk" className="inline-flex items-center gap-1 font-bold text-[#ffba84] underline underline-offset-4">
            Explore the results <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  )
}

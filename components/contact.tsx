'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import { profile } from '@/lib/profile'
import { cn } from '@/lib/utils'

const links = [
  { name: 'GitHub', href: profile.github, color: 'bg-[#24292f] text-white' },
  { name: 'LinkedIn', href: profile.linkedin, color: 'bg-[#0a66c2] text-white' },
  { name: 'Codolio', href: profile.codolio, color: 'bg-[#ffd4a8] text-[#381b12]' },
  { name: 'Instagram', href: profile.instagram, color: 'bg-gradient-to-br from-[#8b36b7] via-[#aa2968] to-[#9e3921] text-white' },
] as const

function SocialLogo({ brand }: { brand: (typeof links)[number]['name'] }) {
  const iconClass = 'size-5 shrink-0'

  if (brand === 'Codolio') {
    /* eslint-disable-next-line @next/next/no-img-element */
    return <img src="/codolio.svg" alt="" width="20" height="20" className={iconClass} />
  }

  if (brand === 'Instagram') {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true" fill="currentColor">
      {brand === 'GitHub' ? (
        <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54 0-.27-.01-1.15-.01-2.08-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.64 1.22 3.28.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.15-3.02-.11-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.75 10.75 0 0 1 5.63 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.7.11 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08 0 1.5-.01 2.7-.01 3.07 0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
      ) : (
        <path d="M6.5 8.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM4.8 10h3.4v10H4.8V10Zm5.6 0h3.2v1.4h.1a3.6 3.6 0 0 1 3.2-1.8c3.4 0 4.1 2.2 4.1 5V20h-3.4v-4.8c0-1.2 0-2.7-1.7-2.7s-2.1 1.3-2.1 2.6V20h-3.4V10Z" />
      )}
    </svg>
  )
}

export function Contact() {
  const [copyStatus, setCopyStatus] = useState('')
  const [emailName, emailHost] = profile.email.split('@')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('Email copied')
    } catch {
      setCopyStatus('Select the address to copy it')
    }
  }

  function composeEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const subject = encodeURIComponent('Portfolio inquiry from ' + fields.get('name'))
    const body = encodeURIComponent(fields.get('message') + '\n\nReply to ' + fields.get('email'))
    window.location.href = 'mailto:' + profile.email + '?subject=' + subject + '&body=' + body
  }

  return (
    <section id="contact" className="scroll-mt-12 bg-dots px-5 pb-28 pt-20 md:pb-36 md:pt-28">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border-[3px] border-foreground bg-primary p-6 shadow-brutal sm:p-9">
          <h2 className="text-4xl font-black tracking-tighter sm:text-6xl">Get in touch<span className="text-secondary">.</span></h2>
          <p className="mt-5 flex items-center gap-2 text-sm font-bold"><MapPin className="size-4" aria-hidden="true" /> {profile.location}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2 rounded-lg border-2 border-foreground bg-card p-2">
            <a href={'mailto:' + profile.email} className="flex min-w-0 flex-1 items-center gap-2 px-1 text-xs font-bold underline underline-offset-4 sm:text-sm">
              <Mail className="size-4 shrink-0" aria-hidden="true" /> <span className="min-w-0 [overflow-wrap:anywhere]">{emailName}<wbr />@{emailHost}</span>
            </a>
            <button type="button" aria-label="Copy email address" onClick={copyEmail} className="rounded-md border-2 border-foreground bg-background p-2 hover:bg-primary">
              {copyStatus === 'Email copied' ? <Check className="size-4" /> : <Copy className="size-4" />}
            </button>
          </div>
          {copyStatus && <p className="mt-2 text-sm font-semibold" role="status">{copyStatus}</p>}
          <div className="mt-5 grid grid-cols-2 gap-3">
            {links.map(({ name, href, color }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" className={cn('flex min-h-11 min-w-0 items-center gap-2 rounded-lg border-2 border-foreground px-2.5 py-2 text-sm font-bold shadow-brutal-sm outline-offset-4 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 sm:px-3', color)}>
                <SocialLogo brand={name} /> <span className="[overflow-wrap:anywhere]">{name}</span>
                <ArrowUpRight className="ml-auto hidden size-3.5 shrink-0 sm:block" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={composeEmail} className="rounded-2xl border-[3px] border-foreground bg-card p-6 shadow-brutal sm:p-9">
          <h3 className="text-2xl font-black tracking-tight sm:text-3xl">Write a message</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-bold">Your name
              <input name="name" required autoComplete="name" className="min-w-0 rounded-md border-2 border-foreground bg-background px-3 py-2 font-normal" />
            </label>
            <label className="grid gap-1.5 text-sm font-bold">Your email
              <input name="email" type="email" required autoComplete="email" className="min-w-0 rounded-md border-2 border-foreground bg-background px-3 py-2 font-normal" />
            </label>
          </div>
          <label className="mt-4 grid gap-1.5 text-sm font-bold">Message
            <textarea name="message" required rows={5} maxLength={1500} className="rounded-md border-2 border-foreground bg-background px-3 py-2 font-normal" />
          </label>
          <button type="submit" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-foreground bg-[#FF90E8] px-4 py-2 font-bold shadow-brutal-sm hover:bg-primary">
            Open in email app <Send className="size-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  )
}

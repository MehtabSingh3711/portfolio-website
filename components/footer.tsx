import { profile } from '@/lib/profile'

export function Footer() {
  return (
    <footer className="relative mt-auto border-t-2 border-foreground bg-foreground text-background">
      <div className="pointer-events-none absolute inset-x-0 bottom-full px-5">
        <div className="relative mx-auto max-w-6xl">
          <svg aria-hidden="true" viewBox="0 0 130 76" className="absolute bottom-0 right-0 w-24 overflow-visible md:w-32">
            <g className="origin-[109px_61px] motion-safe:animate-[dog-wag_1.2s_ease-in-out_infinite]">
              <path d="M101 64c8-1 10-22 23-23 3 0 4 4 2 6-4 4-3 16-8 21l-13 4z" fill="#171912" />
              <path d="M122 43c2-2 5-1 5 2l-4 5-4-2z" fill="#f4ebdc" />
            </g>
            <path d="M25 75c0-25 15-40 42-40 27 0 42 15 42 40z" fill="#171912" />
            <path d="M25 21c5-14 22-20 40-20s35 6 40 20v27c0 16-18 26-40 26S25 64 25 48z" fill="#171912" />
            <path d="M31 10C16 10 8 26 12 44c2 8 11 11 16 2 4-7 6-23 8-30zm67 0c15 0 23 16 19 34-2 8-11 11-16 2-4-7-6-23-8-30z" fill="#171912" />
            <path d="M18 33c1-10 5-16 12-19-2 8-5 17-7 22-2 5-6 3-5-3m94 0c-1-10-5-16-12-19 2 8 5 17 7 22 2 5 6 3 5-3" fill="#eab2ad" />
            <g className="origin-[65px_36px] motion-safe:animate-[dog-blink_5s_ease-in-out_infinite]">
              <circle cx="47" cy="34" r="12" fill="#fff9ef" /><circle cx="83" cy="34" r="12" fill="#fff9ef" />
              <circle cx="48" cy="36" r="8" fill="#171912" /><circle cx="82" cy="36" r="8" fill="#171912" />
              <circle cx="50" cy="33" r="2.6" fill="white" /><circle cx="84" cy="33" r="2.6" fill="white" />
            </g>
            <ellipse cx="36" cy="49" rx="5" ry="2.5" fill="#ef96ad" /><ellipse cx="94" cy="49" rx="5" ry="2.5" fill="#ef96ad" />
            <path d="M48 52c1-9 9-12 17-12s16 3 17 12c1 9-7 13-17 13s-18-4-17-13z" fill="#fff1db" />
            <path d="M60 55h10v6a5 5 0 0 1-10 0z" fill="#ed8ca2" />
            <path d="M61 47c-5-4 13-4 8 0l-4 3z" fill="#171912" />
            <path d="M65 50v3m0 0c-4 4-7 4-9 1m9-1c4 4 7 4 9 1" fill="none" stroke="#171912" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M15 76c0-9 8-13 17-13s14 5 14 13zm69 0c0-8 5-13 14-13s17 4 17 13z" fill="#171912" />
            <path d="M25 74v-3m7 3v-3m66 3v-3m7 3v-3" stroke="#fff1db" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-7">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-md border-2 border-background bg-primary font-mono text-sm font-bold text-primary-foreground">{profile.initials}</span>
          <span className="text-sm font-bold">{profile.name}</span>
        </div>
        <p className="font-mono text-xs text-background/80">AI Engineer · {profile.location}</p>
        <a href="#top" className="rounded-md border-2 border-background px-3 py-1.5 text-xs font-bold hover:bg-primary hover:text-primary-foreground">Back to top ↑</a>
      </div>
    </footer>
  )
}

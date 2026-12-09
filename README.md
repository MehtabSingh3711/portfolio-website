# Mehtab Singh’s portfolio

A Next.js portfolio for Mehtab Singh, an AI engineer and computer science student in Nangal, Punjab. It includes seven project case studies, internship and education details, and links to résumé credentials.

## Run locally

Install dependencies with `npm ci` and run `npm run dev`. Open [localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push the contents of this directory to a repository in your personal GitHub account.
2. In Vercel, select the Hobby plan and choose **Add New → Project**. Import the repository and select the **Next.js** preset. Use the repository root and the default build settings. This project requires no environment variables. [Import a Git repository](https://vercel.com/docs/git)
3. Select **Deploy** and open the assigned `vercel.app` address. Check the homepage, a project case study, and the résumé link.
4. To use `mehtab-singh.app`, add it under **Settings → Domains** and follow the DNS instructions in Vercel. If you use the assigned Vercel address as the permanent domain, set `profile.url` in `lib/profile.ts` to that address and push the change to `main`. The site uses this value in canonical URLs, the sitemap, and robots metadata. [Custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain)

## Update the content

- `lib/profile.ts` contains the identity, social links, résumé, and certifications.
- `lib/projects.ts` contains the featured cards. `lib/case-studies.ts` contains the deep-dive copy, ASCII diagrams, and evidence tables. Each case study links to its GitHub README and any additional sources.
- The carousel and case study share the cover in `public/projects/`. Set the project’s `image.src` and `image.alt` together if you replace one. Keep the main subject centered so it reads in the shallow mobile crop.

## Artwork prompts

The built-in image generator created the transparent portrait and seven covers. The web assets are saved as WebP files.

The hero uses the transparent Woodland Pine Ridge portrait in `public/mehtab-woodland-pine-ridge.webp`.

The shared prompt calls for a square, edge-to-edge neo-brutalist print illustration with thick black outlines, matte color planes, offset shadows, restrained halftone, and screenprint grain. Center the main subject in the middle 70% and across the horizontal center for a shallow mobile crop. Leave the outer edges in the dominant hue. Omit headlines, legible words, signatures, and watermarks.

| Cover | Palette | Subject prompt |
| --- | --- | --- |
| Cross-Chain Crypto Risk | Chartreuse `#C6F763` | Graphite wallet inside a transaction graph of coins and evidence edges, with orange and cobalt paths. |
| Nyaya AI | Marigold `#FFCA66` | India-inspired scales of justice above a cream contract with highlighted clauses and a pink annotation tab. |
| PoetryDNA | Lavender `#C1ACFD` | Open poetry book with abstract stanzas, peach and yellow token highlights, and a ribbon of stylometric plot dots. |
| S.A.G.E. | Jade mint `#85E0BE` | Violet notebook with ivory pages, connected source tabs, and routing arrows for a study workflow. |
| Flight Delay Prediction | Sky blue `#97D4FF` | Passenger jet against cream clouds with a route arc, clock, and orange time-warning tile. |
| Azure Audio Analytics | Electric cobalt `#4161E5` | Cream microphone, audio waves, a transcript with a redaction bar, and a cloud storage shape. |
| F1 Pace Predictor | Scarlet `#FF514F` | Sponsor-free modern Formula 1 car in low three-quarter view, with a checkered kerb, telemetry trace, and stopwatch. Show the verified metric in page text. |

The original template’s MIT notice is retained in [LICENSE](LICENSE).

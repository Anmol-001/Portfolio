# Anmol Kumar · Portfolio

**Live:** https://portfolio.anmolkumar562003.workers.dev

The personal portfolio of Anmol Kumar, a software engineer who builds AI products, real-time collaborative systems and full-stack applications. It's a single page with a retro pixel-art look, made so a recruiter can find the right evidence quickly.

## What's on the page

- **Hero**: who I am, what I build, and a direct way to get in touch.
- **Selected work**: six projects, led by DocAsk and MeetSpace, each with a short summary, an "Evidence" line naming what was actually built, the tech stack, and links to the repository and live product. On desktop the section stays in place and the cards slide sideways as you scroll; on phones, short screens or with reduced motion they stack vertically.
- **Experience and skills**: internship, education and grouped technical skills.
- **Ask Anmol**: a small assistant in the navigation bar. Ask something like *"Has he built with WebRTC?"* and it sends you to the project that answers it. It uses keyword routing over the portfolio's own content (no LLM calls), so it only answers from what's documented on the page and says so when it can't.
- **Light and dark themes**: the choice is remembered and applied before first paint.

## Featured projects

| Project | What it is | Stack |
| --- | --- | --- |
| [DocAsk](https://github.com/Anmol-001/DocAsk) ([live](https://doc-ask-pi.vercel.app)) | PDF question answering with retrieval-grounded, cited answers | Next.js, TypeScript, LangChain, Gemini, vector search |
| [MeetSpace](https://github.com/Anmol-001/MeetSpace) | Real-time collaborative developer workspace with shared editing, voice and sandboxed code execution | Go, React, WebSockets, WebRTC, PostgreSQL |
| PubliSHer ([live](https://shopify-content-publisher.lovable.app)) | Multi-store Shopify publishing workspace: OAuth store connection, safe HTML previews and Admin GraphQL publishing for articles, pages and products | TanStack Start, React, TypeScript, Supabase, Shopify GraphQL |
| [Searchlight](https://github.com/Anmol-001/SEO-Opportunity-Analyzer) ([live](https://searchlight-ten.vercel.app)) | SEO opportunity intelligence: crawls a site, researches search results and competitors, outputs a prioritized report | Next.js, TypeScript, Prisma, PostgreSQL, Gemini |
| [PeerFlow](https://github.com/Anmol-001/PeerFlow) | LAN peer-to-peer desktop app for discovery, messaging and resumable file transfer | Python, PyQt5, TCP |
| [spidey-tracker](https://github.com/Anmol-001/spidey-tracker) | Incident-tracking monorepo with validation, JWT auth and RBAC | React, Express, MongoDB, TypeScript, Zod |

## Tech stack

- **React 19** with the Next.js App Router API, built by [vinext](https://www.npmjs.com/package/vinext) on **Vite**
- **Cloudflare Workers** for hosting and image optimization
- **Tailwind CSS 4** plus hand-written CSS for the pixel-art design system
- **TypeScript**, ESLint (with `jsx-a11y`), and Node's built-in test runner

## Running it locally

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

## Checks

```bash
npm test         # builds, then server-renders the page and checks the output
npm run lint
```

The tests verify the rendered HTML: title, hero, projects, the Ask Anmol entry point, social-preview metadata (including a guard against `localhost` URLs) and structured data.

## Configuration

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Absolute base URL for canonical, Open Graph and Twitter image links | `https://portfolio.anmolkumar562003.workers.dev` |

Set it when the site moves to a custom domain.

## Project layout

```
app/              page, layout (metadata + JSON-LD) and styles
public/           images, social-preview image and résumé PDF
worker/           Cloudflare Worker entry point
tests/            rendered-HTML tests
portfolio-data/   source content and original media
docs/             product requirements for the portfolio
```

## Contact

- Email: [anmolkumar2003.work@gmail.com](mailto:anmolkumar2003.work@gmail.com)
- LinkedIn: [anmol-kumar](https://www.linkedin.com/in/anmol-kumar-17a292137/)
- GitHub: [Anmol-001](https://github.com/Anmol-001)

# Portfolio source data

Last synchronized: **25 August 2026**

This folder is the local source of truth for the portfolio website. The structured data lives in `profile.json` so the project grid, case-study pages, contact links, and recruiter bot can consume the same information.

## Resume source

The updated resume is preserved unchanged at `../output/pdf/Anmol-Kumar-Resume.pdf`. It was stored on 25 August 2026 as a byte-for-byte copy of `AK Updated.pdf` with SHA-256 `06B7980320371F6A4FF132E9014B676A8399D663D6A90C7B21F2E385131D9909`.

Its contents have deliberately not been merged into the structured portfolio claims yet. Experience, projects, technologies, contact details, and other resume statements should be reconciled with the GitHub-derived dataset before they are published or used by the recruiter bot.

## Introduction photo

The original square portrait for the introduction card is preserved unchanged at `media/anmol-kumar-introduction.jpeg`. It is 1254 by 1254 pixels and has SHA-256 `34E3E088F426B088F6CEFAA8BF40A031DA93C466EF7F33320995853B0193F1AA`.

Keep this file as the master source. Generate appropriately cropped and compressed WebP or AVIF derivatives once the final card dimensions and responsive breakpoints are established.

An 800 × 800 JPEG derivative is published at `public/anmol-kumar-photo.jpg` and used in the About section; the hero uses the pixel-art portrait at `public/anmol-kumar-introduction.jpg`.

## Public identity and contact

- Name: Anmol Kumar
- GitHub: https://github.com/Anmol-001
- Email: `anmolkumar2003.work@gmail.com`
- LinkedIn: https://www.linkedin.com/in/anmol-kumar-17a292137/
- X: https://x.com/AnmolKu07678666
- Discord: the profile README links only to `https://discord.com/channels/@me`. This is not a public username or profile, so the exact Discord handle still needs to be supplied before launch.

Only information publicly exposed through the GitHub profile and its linked destinations has been recorded.

## Recommended project hierarchy

1. **MeetSpace** — lead case study for real-time systems, collaboration, Go, WebSockets, WebRTC, and product breadth.
2. **DocAsk** — lead AI case study for RAG, vector search, Gemini, multi-tenant design, and full-stack TypeScript.
3. **PeerFlow** — systems project for P2P networking, desktop engineering, custom protocols, reliability, and testing.
4. **spidey-tracker** — software architecture case study for MERN, API design, validation, authentication, and RBAC. Clearly label unfinished roadmap items.
5. **Gemini-Chatbot**, **Movierecommendationsystem**, and **Landing-page-using-Bootstrap** — supporting or archive work rather than hero projects.
6. **SmartContractDevelopment** — treat as a learning resource, not evidence of shipped smart-contract work, unless later code review establishes otherwise.
7. **Anmol-001** — profile repository; never show it as a portfolio project.

## Recruiter-bot routing idea

The `recruiterQuestions` and `documentedTechnologies` fields in `profile.json` form the first retrieval index for the planned interactive bot.

| Recruiter intent | Relevant work | Suggested skills to surface |
| --- | --- | --- |
| AI, LLMs, RAG, document search | DocAsk | Gemini, LangChain, vector search, MongoDB Atlas, Next.js, TypeScript |
| Real-time collaboration or developer tools | MeetSpace | Go, React, WebSockets, WebRTC, PostgreSQL, Monaco, RBAC |
| Networking, sockets, P2P, desktop apps | PeerFlow | Python, PyQt5, TCP, custom protocols, testing, integrity checks |
| MERN architecture, APIs, auth, security | spidey-tracker | React, Express, MongoDB, TypeScript, Zod, JWT, RBAC |
| Data science or recommendations | Movierecommendationsystem | Jupyter Notebook, recommendation systems, data science |
| Vanilla frontend implementation | Gemini-Chatbot | HTML, CSS, JavaScript |

For an in-scope question, the answer should use this pattern:

1. Give a direct one- or two-sentence answer.
2. Show only the skills evidenced by the matched project.
3. Name the most relevant project and explain the match.
4. Offer a **See work** button linked to the live demo when available, otherwise to the GitHub repository or future case-study section.

For an unsupported question, the bot should be honest: it should say that the current portfolio does not provide enough evidence and offer related, verifiable work instead. It must not infer skills merely from repository names.

## Evidence policy

Descriptions and capabilities are currently based on public repository metadata and self-authored READMEs. They are useful for information architecture and early copy, but they are not an independent technical audit. Before writing final case studies, review each featured repository's code, screenshots, deployment health, measurable outcomes, and Anmol's exact contribution.

Avoid displaying follower, following, star, and repository totals as permanent copy. Those counts are volatile and cached pages may disagree.

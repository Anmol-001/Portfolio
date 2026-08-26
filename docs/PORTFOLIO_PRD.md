# Product Requirements Document: Anmol Kumar Portfolio

**Version:** 0.1 rough-draft baseline  
**Date:** 26 August 2026  
**Owner:** Anmol Kumar  
**Status:** Draft for visual and content review

## 1. Product summary

Anmol Kumar's portfolio will be a high-impact, single-page engineering portfolio that combines cinematic editorial design with fast evidence discovery. Its job is not merely to list projects; it should help recruiters understand what Anmol builds, why the work is technically meaningful, and which project proves a specific skill.

The experience has two complementary paths:

1. A scroll-led narrative for visitors who want to explore.
2. A navigation-level **Ask Anmol** assistant for recruiters who arrive with a specific question.

The website should feel like a product Anmol engineered, not a themed résumé template.

## 2. Problem statement

Recruiters usually scan a portfolio quickly. A traditional project grid forces them to infer which work is relevant to AI, real-time systems, backend architecture, or networking. At the same time, visually ambitious portfolios often hide useful evidence behind slow animation or unclear navigation.

This portfolio must create a strong first impression while reducing the time required to find credible, role-relevant work.

## 3. Goals

- Establish Anmol's positioning within the first screen: software engineer building AI products, real-time systems, developer tools, and full-stack products.
- Turn the hero into a memorable identity moment using strong typography and the supplied portrait.
- Present four featured projects as distinct technical case-study previews.
- Let recruiters ask a relevant question and receive an evidence-grounded answer, skill list, and **See work** action.
- Make every important experience usable without the bot.
- Preserve performance, accessibility, and mobile usability despite the motion-rich direction.
- Maintain one structured content source for the website and assistant.

## 4. Non-goals for the first production release

- A general-purpose conversational AI assistant.
- Answers based on the open web or unsupported résumé inference.
- User accounts, recruiter profiles, saved chats, or persistent chat history.
- A CMS or database-backed editing interface.
- Long-form case-study routes for every repository.
- WebGL-heavy effects, forced horizontal scrolling, or animation that blocks reading.
- Presenting incomplete, private, or learning-only repositories as shipped products.

## 5. Primary audiences

### 5.1 Technical recruiter

Needs to establish role fit in two to four minutes. Common questions include whether Anmol has built AI products, secure backends, real-time systems, or production-style full-stack applications.

### 5.2 Engineering manager or interviewer

Needs technical depth: architecture, technologies, system boundaries, reliability considerations, and evidence that Anmol understands more than UI implementation.

### 5.3 Founder or early-stage team

Needs product breadth, ownership, speed, and evidence that Anmol can work across interface, backend, infrastructure, and applied AI.

## 6. Positioning and message hierarchy

### Primary statement

> I build intelligent products for the real-time web.

### Supporting statement

> Full-stack engineer working across AI, collaborative systems, developer tools, and thoughtful product experiences.

### Proof pillars

- **AI products:** DocAsk
- **Real-time collaboration:** MeetSpace
- **Networking and desktop systems:** PeerFlow
- **Secure MERN architecture:** spidey-tracker

## 7. Experience principles

1. **Identity before interface:** the hero should introduce Anmol before asking visitors to operate a tool.
2. **Evidence over adjectives:** technical claims must point to a project, experience entry, or approved source.
3. **Motion with purpose:** animation should reveal hierarchy, continuity, or system relationships.
4. **Two speeds:** enable slow visual exploration and fast question-led retrieval.
5. **Honest boundaries:** unsupported bot questions receive a transparent limitation message.
6. **Progressive enhancement:** core information and navigation remain available when animation is reduced or unavailable.

## 8. Information architecture

1. Hero and identity card
2. Positioning manifesto
3. Featured-project scroll stack
4. Capability marquee
5. Experience and technical range
6. About Anmol
7. Contact call to action
8. Global Ask Anmol panel, accessible from navigation and selected secondary actions

## 9. Detailed product requirements

### 9.1 Hero

The hero must occupy approximately the first viewport and include:

- Anmol's name or monogram in the navigation.
- Location and role context.
- Primary headline and supporting copy.
- Supplied portrait inside a distinctive introduction card.
- Primary **Explore selected work** action.
- Availability statement.
- Subtle technical-grid, orbital, and depth motifs.
- Scroll cue on larger screens.

The portrait card may enter with a small rotation and depth effect. The animation must finish quickly and must not delay reading.

### 9.2 Navigation

- Navigation begins transparent/minimal over the hero.
- After the hero, it becomes a compact sticky capsule.
- Desktop links: Work, About, Experience, Contact.
- **Ask Anmol** is the visually distinct action on the right.
- On mobile, section links may collapse while **Ask Anmol** remains directly available.
- Anchor navigation must account for the sticky header.

### 9.3 Featured work

The initial featured order is:

1. MeetSpace
2. DocAsk
3. PeerFlow
4. spidey-tracker

Each card must contain:

- Project name and category.
- Short product explanation.
- An evidence-oriented technical summary.
- Four to six relevant skill chips.
- Repository action.
- Live-product action when a verified deployment exists.
- A visual system that does not require unavailable screenshots.

On larger screens, cards may pin and stack during scrolling. On smaller screens, they become a normal vertical list to preserve performance and readability.

Incomplete roadmap items must not be phrased as finished capabilities.

### 9.4 Experience and skills

The first draft includes:

- Software Engineering Intern, Xapotech Systems, June-August 2025.
- B.Tech in Electronics and Communication Engineering, 2022-2026.
- Skill groups for languages, product engineering, systems/data, and AI/tooling.

Resume-sourced claims must be reconciled with Anmol before final launch. Final copy should focus on outcomes and ownership rather than reproducing every résumé bullet.

### 9.5 Ask Anmol assistant

#### Placement

- The assistant is opened from the navigation after the visitor has encountered the hero.
- It must not appear as a generic floating chat bubble.
- It opens as a right-side panel on desktop and a full-height sheet on mobile.

#### Opening state

The assistant explains that it answers only from portfolio evidence and shows suggested prompts.

#### Supported intent groups for MVP

- AI, LLM, RAG, document intelligence, Gemini, vector search.
- Real-time collaboration, WebSockets, WebRTC, Go, developer tools.
- Networking, TCP, peer-to-peer systems, Python desktop applications.
- Backend, API design, authentication, RBAC, MERN, architecture.
- Featured-project discovery.

#### Answer contract

For a supported question, the assistant must:

1. Answer directly in one short paragraph.
2. Identify the most relevant project.
3. Display only project-evidenced skills.
4. Provide a **See [project]** action.
5. Close the panel and scroll to the matching project when that action is selected.

For an unsupported question, it must:

- State that there is not enough verified evidence.
- Suggest supported areas without inventing experience.
- Avoid making personality, seniority, compensation, authorization, or availability claims that are not present in approved data.

#### MVP implementation

The rough draft uses transparent deterministic intent matching against approved topics. This makes the interaction testable and prevents hallucination.

#### Production assistant direction

A later version may use retrieval over the approved portfolio JSON, reviewed résumé facts, and case-study content. The model must receive retrieved evidence, project identifiers, allowed URLs, and a strict response schema. It must not browse the web during a recruiter conversation.

Suggested structured response:

```json
{
  "answer": "string",
  "skills": ["string"],
  "projectId": "string or null",
  "confidence": "supported or unsupported"
}
```

### 9.6 Contact

- End with a high-contrast call to action.
- Primary contact: `anmolkumar2003.work@gmail.com`.
- Include GitHub and LinkedIn in the about or footer area.
- Discord must not be shown until Anmol supplies a usable public handle or invite.
- Avoid exposing a phone number unless Anmol explicitly approves it for the public site.

## 10. Motion specification

### Hero motion

- Staggered text entrance under one second.
- Portrait-card entrance with restrained translation and rotation.
- Slow ambient orbit drift.

### Scroll motion

- Manifesto and section headings reveal as they enter the viewport.
- Featured cards pin and stack on capable desktop browsers.
- Project visual treatments may scale slightly into focus.
- Capability marquee moves continuously at a low visual priority.
- Sticky navigation changes form after approximately 70% of the first viewport.

### Motion constraints

- No animation may prevent clicking, reading, or scrolling.
- No scroll-jacking.
- No autoplay audio.
- `prefers-reduced-motion` disables nonessential motion and smooth scrolling.
- Mobile layouts replace pinned project cards with normal document flow.

## 11. Visual system

### Palette

- Near-black charcoal: primary environment.
- Deep navy/cobalt: depth and real-time system accents.
- Warm off-white: primary text and editorial sections.
- Acid lime: interaction and identity accent.
- Project-specific secondary accents: cobalt, violet, and coral.

### Typography

- Large modern sans-serif for primary statements.
- Serif italic used sparingly for emotional or human emphasis.
- Monospace for evidence labels, technical metadata, and system states.

### Imagery

- Supplied portrait is the identity anchor.
- Project visuals may begin as abstract system interfaces built in code.
- Final case studies should use real screenshots or recorded interactions where available.

## 12. Content and evidence model

The canonical working dataset is `portfolio-data/profile.json`.

Evidence levels:

1. **Public repository metadata:** repository name, URL, language, dates, deployment link.
2. **Repository documentation:** self-described features and technologies.
3. **Resume source:** education, experience, projects, and skills supplied by Anmol.
4. **Independently reviewed:** claims confirmed through code review, live product validation, or Anmol's explicit approval.

Final case-study copy should distinguish documentation from independently validated implementation. Repository counts, followers, and stars should not be permanent headline content because they are volatile.

## 13. Accessibility requirements

- Target WCAG 2.2 AA for primary content and controls.
- All navigation and bot functions must be keyboard accessible.
- Bot panel supports Escape to close and moves focus to the question field when opened.
- Visible focus styles on all interactive elements.
- Semantic headings remain ordered.
- Portrait has useful alt text; decorative interface visuals remain hidden from assistive technology.
- Text and controls maintain adequate contrast.
- Touch targets should be at least approximately 44 by 44 pixels where practical.

## 14. Performance requirements

- Initial page should remain responsive on mid-range mobile devices.
- Prefer CSS motion over large animation libraries for the first release.
- Serve responsive WebP or AVIF portrait variants before production launch.
- Lazy-load below-the-fold media when real project imagery is added.
- Avoid WebGL unless a later concept provides clear value and a measured fallback.
- Target a Lighthouse performance score of 85 or higher and accessibility score of 95 or higher on production hosting.

## 15. SEO and sharing

- Unique title and description centered on Anmol's engineering positioning.
- Canonical root URL.
- Open Graph and X large-image metadata.
- Branded landscape social preview using the portfolio palette and exact positioning language.
- Semantic project headings and descriptive link labels.
- Structured person/project data can be added after public facts and final URLs are approved.

## 16. Analytics and success signals

Recommended privacy-conscious events:

- `hero_explore_clicked`
- `project_viewed` with project identifier
- `project_repository_clicked`
- `project_live_clicked`
- `ask_anmol_opened`
- `ask_anmol_question_submitted` with intent category only, not raw question text
- `ask_anmol_see_work_clicked`
- `contact_email_clicked`

Initial success criteria:

- A recruiter can identify Anmol's positioning in under 15 seconds.
- A recruiter can reach a relevant project from the assistant in two interactions or fewer.
- Every supported assistant answer routes to evidence.
- No unsupported skill is displayed as verified.
- Project and contact actions remain usable on mobile and with reduced motion.

## 17. Technical direction

- Single-page React/Vinext site for the first release.
- Static portfolio content, with the JSON dataset as the eventual generated source.
- CSS-driven transitions and progressive view-timeline enhancements.
- No database required for MVP.
- Deterministic in-browser bot for the rough draft.
- Production AI assistant, if adopted, should use a server-side endpoint, structured retrieval, rate limits, input validation, prompt-injection defenses, and no exposure of provider secrets.

## 18. Delivery phases

### Phase 0: Rough draft — current

- Hero and portrait direction.
- Sticky navigation with Ask Anmol.
- Four featured project cards.
- Representative scroll motion.
- Interactive deterministic assistant.
- Experience, about, and contact sections.
- Responsive and reduced-motion behavior.
- PRD and social preview.

### Phase 1: Content validation

- Review résumé claims with Anmol.
- Review code and deployment health for featured projects.
- Confirm exact contribution, outcomes, constraints, and lessons for each case study.
- Confirm availability wording, public phone policy, and Discord handle.

### Phase 2: Visual production

- Add real project screenshots or short interaction captures.
- Tune motion timing across breakpoints.
- Produce optimized portrait derivatives.
- Refine type, spacing, and project-specific art direction.

### Phase 3: Production assistant

- Build the approved retrieval corpus.
- Add structured server-side responses and safeguards.
- Test supported, ambiguous, irrelevant, and adversarial questions.
- Add rate limits and privacy-conscious analytics.

### Phase 4: Launch

- Cross-browser and device QA.
- Accessibility audit.
- Performance and metadata validation.
- Custom domain and analytics configuration.

## 19. Rough-draft acceptance criteria

- [ ] Hero clearly states what Anmol builds and uses the supplied portrait.
- [ ] Navigation remains usable and visibly promotes Ask Anmol.
- [ ] Ask Anmol opens and closes by pointer and keyboard.
- [ ] Suggested bot questions produce relevant answers, skills, and project routes.
- [ ] Unsupported questions do not generate unsupported claims.
- [ ] Four featured projects link to their public repositories.
- [ ] Verified live links are available for DocAsk and any other confirmed deployment.
- [ ] Desktop includes a representative pinned-card scroll effect.
- [ ] Mobile uses normal-flow project cards and readable typography.
- [ ] Reduced-motion mode removes nonessential motion.
- [ ] Experience, about, contact, GitHub, LinkedIn, and email are present.
- [ ] Social metadata and preview image are configured.
- [ ] Site completes a production build without errors.

## 20. Open decisions before production

- Final headline and exact role label.
- Whether “Open to opportunities” is accurate at launch.
- Whether the résumé should be publicly downloadable.
- Exact Discord handle or removal of Discord.
- Whether SEO Growth Agent should become a public featured/supporting project.
- Real screenshots and measurable outcomes for each featured case study.
- Whether Ask Anmol remains deterministic or moves to a server-side retrieval model.
- Custom domain and production analytics provider.

"use client";

import { type FormEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";

const THEME_EVENT = "portfolio-theme-change";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
}

const readDarkMode = () => document.documentElement.dataset.theme === "dark";
const readServerDarkMode = () => false;

type ProjectVideoSource = {
  src: string;
  poster: string;
  width: number;
  height: number;
};

type Project = {
  id: string;
  index: string;
  title: string;
  eyebrow: string;
  summary: string;
  proof: string;
  skills: string[];
  repository?: string;
  live?: string;
  tone: string;
  interfaceLabel: string;
  video?: ProjectVideoSource;
};

type BotReply = {
  role: "bot";
  text: string;
  skills?: string[];
  project?: Pick<Project, "id" | "title">;
};

type ChatMessage = BotReply | { role: "user"; text: string };

function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      focusable="false"
      viewBox="0 0 24 24"
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.84a9.6 9.6 0 0 1 2.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path d="M5.4 7.5A2.1 2.1 0 1 0 5.4 3.3a2.1 2.1 0 0 0 0 4.2ZM3.6 20.7h3.6V9.1H3.6v11.6ZM9.5 9.1h3.4v1.6h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.4H17v-5.67c0-1.35-.03-3.1-1.89-3.1-1.89 0-2.18 1.48-2.18 3v5.77H9.5V9.1Z" />
    </svg>
  );
}

const projects: Project[] = [
  {
    id: "docask",
    index: "01",
    title: "DocAsk",
    eyebrow: "AI document intelligence",
    summary:
      "A full-stack PDF question-answering product that retrieves evidence, maintains context, and produces grounded answers with citations.",
    proof:
      "Combines RAG, Gemini, LangChain, MongoDB Atlas Vector Search, JWT authentication, multi-tenant isolation, and rate limiting.",
    skills: ["Next.js", "TypeScript", "RAG", "Gemini", "LangChain", "Vector Search"],
    repository: "https://github.com/Anmol-001/DocAsk",
    live: "https://doc-ask-pi.vercel.app",
    tone: "acid",
    interfaceLabel: "INGEST / RETRIEVE / ANSWER",
    video: { src: "/videos/docask.mp4", poster: "/videos/docask-poster.jpg", width: 1280, height: 720 },
  },
  {
    id: "meetspace",
    index: "02",
    title: "MeetSpace",
    eyebrow: "Real-time collaborative workspace",
    summary:
      "A developer workspace where teams can code, execute, communicate, and think visually together in one shared environment.",
    proof:
      "Documents collaborative editing, WebSocket synchronization, WebRTC voice, RBAC, PostgreSQL persistence, and isolated code execution.",
    skills: ["Go", "React", "WebSockets", "WebRTC", "PostgreSQL", "Monaco"],
    repository: "https://github.com/Anmol-001/MeetSpace",
    tone: "cobalt",
    interfaceLabel: "SYNC / BUILD / SPEAK",
    video: { src: "/videos/meetspace.mp4", poster: "/videos/meetspace-poster.jpg", width: 1280, height: 720 },
  },
  {
    id: "publisher",
    index: "03",
    title: "PubliSHer",
    eyebrow: "Shopify content publishing",
    summary:
      "A multi-store publishing workspace where Shopify merchants write blog articles, pages, and products, preview them safely, and publish straight to their store. A demo mode lets anyone try the editor without connecting a store.",
    proof:
      "Implements Shopify OAuth with one-time state and HMAC verification, AES-GCM-encrypted access tokens kept server-side, sanitized iframe previews with an SEO result preview, and Admin GraphQL publishing for articles, pages, and products.",
    skills: ["TanStack Start", "React", "TypeScript", "Supabase", "Shopify GraphQL", "OAuth"],
    live: "https://shopify-content-publisher.lovable.app",
    tone: "coral",
    interfaceLabel: "CONNECT / COMPOSE / PUBLISH",
    video: { src: "/videos/publisher.mp4", poster: "/videos/publisher-poster.jpg", width: 1280, height: 720 },
  },
  {
    id: "searchlight",
    index: "04",
    title: "Searchlight",
    eyebrow: "SEO opportunity intelligence",
    summary:
      "A production-shaped SEO intelligence platform that scans a site, researches live search results and competitors, and turns the evidence into a prioritized opportunity report.",
    proof:
      "Combines secure bounded crawling, Serper and Google Ads signals, competitor analysis, deterministic scoring, Gemini synthesis, PostgreSQL persistence, and staged background processing.",
    skills: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Gemini", "SEO Intelligence"],
    repository: "https://github.com/Anmol-001/SEO-Opportunity-Analyzer",
    live: "https://searchlight-ten.vercel.app",
    tone: "acid",
    interfaceLabel: "SCAN / RESEARCH / PRIORITIZE",
    video: { src: "/videos/searchlight.mp4", poster: "/videos/searchlight-poster.jpg", width: 1280, height: 720 },
  },
  {
    id: "peerflow",
    index: "05",
    title: "PeerFlow",
    eyebrow: "Peer-to-peer desktop systems",
    summary:
      "A LAN-native desktop application for discovering peers, searching shared files, messaging, and moving data directly between machines.",
    proof:
      "Documents resumable transfers, file integrity checks, TCP sockets, a custom protocol, a PyQt5 interface, and 42 passing tests.",
    skills: ["Python", "PyQt5", "TCP", "P2P", "Threading", "Testing"],
    repository: "https://github.com/Anmol-001/PeerFlow",
    tone: "violet",
    interfaceLabel: "DISCOVER / TRANSFER / VERIFY",
    video: { src: "/videos/peerflow.mp4", poster: "/videos/peerflow-poster.jpg", width: 1280, height: 720 },
  },
  {
    id: "spidey-tracker",
    index: "06",
    title: "spidey-tracker",
    eyebrow: "Secure MERN architecture",
    summary:
      "A documented incident-tracking monorepo designed around reusable domain architecture, validation, authentication, and secure defaults.",
    proof:
      "Uses React, Express, TypeScript, MongoDB, Zod, JWT, RBAC, npm workspaces, and a layered controller-service-model structure.",
    skills: ["React", "Express", "MongoDB", "TypeScript", "Zod", "RBAC"],
    repository: "https://github.com/Anmol-001/spidey-tracker",
    tone: "coral",
    interfaceLabel: "VALIDATE / AUTHORIZE / TRACK",
  },
];

// Scroll-driven project section. On wide, tall-enough screens (and when the
// visitor hasn't asked for reduced motion) the section pins and the cards slide
// sideways as the page scrolls. Everywhere else the cards simply stack.
const PROJECT_SCROLL_QUERY =
  "(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";
// Share of each step during which the current card holds still before sliding.
const PROJECT_HOLD = 0.3;
// Extra steps the last card stays pinned before the page moves on.
const PROJECT_END_HOLD = 0.5;
const PROJECT_STEPS = projects.length - 1;
const PROJECT_SCROLL_UNITS = PROJECT_STEPS + PROJECT_END_HOLD;

function projectPositionFromProgress(progress: number): number {
  const unit = progress * PROJECT_SCROLL_UNITS;
  if (unit >= PROJECT_STEPS) return PROJECT_STEPS;
  const step = Math.floor(unit);
  const local = Math.min(Math.max((unit - step - PROJECT_HOLD) / (1 - PROJECT_HOLD), 0), 1);
  return step + local * local * (3 - 2 * local);
}

function projectProgressForIndex(index: number): number {
  const unit = index < PROJECT_STEPS ? index + PROJECT_HOLD / 2 : PROJECT_STEPS + PROJECT_END_HOLD / 2;
  return unit / PROJECT_SCROLL_UNITS;
}

const pad = (value: number) => String(value).padStart(2, "0");

const prompts = [
  "What is Anmol building now?",
  "Has Anmol built AI products?",
  "Show me real-time systems work",
  "What is his backend experience?",
];

const botRoutes = [
  {
    terms: ["searchlight", "seo", "search", "serp", "competitor", "keyword", "scanner", "current", "building now"],
    projectId: "searchlight",
    text: "Searchlight is Anmol's current project: an SEO opportunity analyzer that combines secure site scanning, search and competitor research, keyword signals, deterministic scoring, and grounded AI synthesis into a prioritized report.",
  },
  {
    terms: ["ai", "rag", "llm", "gemini", "document", "vector", "langchain"],
    projectId: "docask",
    text: "Yes. DocAsk is the clearest evidence: a full-stack, retrieval-augmented PDF Q&A product with context-grounded responses, citations, authentication, and conversational memory. It started as his internship work at Xapotech Systems, which he then continued on his own.",
  },
  {
    terms: ["real-time", "realtime", "collaboration", "websocket", "webrtc", "developer tool", "go"],
    projectId: "meetspace",
    text: "MeetSpace is Anmol's strongest real-time systems example. It brings collaborative code editing, WebSocket synchronization, WebRTC voice, code execution, and workspace access control together.",
  },
  {
    terms: ["shopify", "publisher", "publishing", "graphql", "oauth", "ecommerce", "e-commerce", "store", "merchant", "cms"],
    projectId: "publisher",
    text: "PubliSHer is Anmol's Shopify publishing app: merchants connect their store through OAuth, write articles, pages, and products, preview them in a sanitized view, and publish them through the Shopify Admin GraphQL API. Access tokens are encrypted and stay on the server.",
  },
  {
    terms: ["network", "p2p", "peer", "socket", "tcp", "desktop", "python", "file transfer"],
    projectId: "peerflow",
    text: "PeerFlow demonstrates networking and desktop engineering through LAN discovery, direct TCP transfers, resumable downloads, integrity verification, and peer messaging.",
  },
  {
    terms: ["mern", "backend", "api", "auth", "security", "rbac", "architecture", "express", "mongodb"],
    projectId: "spidey-tracker",
    text: "spidey-tracker shows structured MERN backend work: validated APIs, JWT authentication, RBAC, MongoDB, and a layered TypeScript architecture. DocAsk adds production-style AI backend evidence.",
  },
];

// Match whole words (optionally plural) so short terms such as "ai", "go" or
// "api" don't fire inside unrelated words like "email", "google" or "capital".
function mentionsTerm(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?<![a-z0-9])${escaped}s?(?![a-z0-9])`).test(text);
}

// Hover-to-play needs a real hover pointer and a visitor who hasn't asked for
// reduced motion. Everyone else starts the demo with the play button.
const HOVER_PLAY_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function setCardVideoPlaying(card: HTMLElement, play: boolean) {
  const video = card.querySelector("video");
  // Touch screens fire emulated mouseenter/mouseleave around every tap; only a
  // real hover pointer should drive playback, or a tap on ▶ would be undone.
  if (!video || !window.matchMedia(HOVER_PLAY_QUERY).matches) return;
  if (play) void video.play().catch(() => undefined);
  else video.pause();
}

function ProjectVideo({ title, video }: { title: string; video: ProjectVideoSource }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function toggle() {
    const element = videoRef.current;
    if (!element) return;
    if (element.paused) void element.play().catch(() => undefined);
    else element.pause();
  }

  return (
    <div className="visual-video" style={{ aspectRatio: `${video.width} / ${video.height}` }}>
      <video
        ref={videoRef}
        src={video.src}
        poster={video.poster}
        width={video.width}
        height={video.height}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${title} demo video, no sound`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        className="video-toggle"
        type="button"
        aria-label={playing ? `Pause ${title} demo` : `Play ${title} demo`}
        aria-pressed={playing}
        onClick={toggle}
      >
        <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
      </button>
      {!playing && (
        <span className="video-hint" aria-hidden="true">
          <span className="video-hint-hover">Hover to play demo</span>
          <span className="video-hint-tap">Press ▶ to play demo</span>
        </span>
      )}
    </div>
  );
}

function findBotReply(question: string): BotReply {
  const normalized = question.toLowerCase();
  const route = botRoutes
    .map((candidate) => ({
      ...candidate,
      score: candidate.terms.filter((term) => mentionsTerm(normalized, term)).length,
    }))
    .sort((a, b) => b.score - a.score)[0];

  if (!route || route.score === 0) {
    return {
      role: "bot",
      text: "I don't have enough verified portfolio evidence to answer that confidently. Try asking about AI, real-time collaboration, Shopify publishing, SEO, backend architecture, networking, or Anmol's featured projects.",
    };
  }

  const project = projects.find((item) => item.id === route.projectId)!;
  return {
    role: "bot",
    text: route.text,
    skills: project.skills,
    project: { id: project.id, title: project.title },
  };
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const activeProjectRef = useRef(0);
  const projectScrollRef = useRef<HTMLDivElement>(null);
  const projectPinRef = useRef<HTMLDivElement>(null);
  const projectTrackRef = useRef<HTMLDivElement>(null);
  const darkMode = useSyncExternalStore(subscribeToTheme, readDarkMode, readServerDarkMode);
  const [botOpen, setBotOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "bot",
      text: "Ask about Anmol's work, skills, or engineering experience. I answer only from the evidence in this portfolio.",
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Move the project cards sideways in step with vertical scrolling.
  useEffect(() => {
    const scroller = projectScrollRef.current;
    const pin = projectPinRef.current;
    const track = projectTrackRef.current;
    if (!scroller || !pin || !track) return;

    const media = window.matchMedia(PROJECT_SCROLL_QUERY);
    let stops: number[] = [];
    let frame = 0;

    const measure = () => {
      const cards = Array.from(track.children) as HTMLElement[];
      const maxShift = Math.max(0, track.scrollWidth - track.clientWidth);
      stops = cards.map((card) => Math.min(card.offsetLeft, maxShift));
    };

    const update = () => {
      frame = 0;
      let position = 0;
      if (media.matches && stops.length > 1) {
        const distance = scroller.offsetHeight - window.innerHeight;
        const progress =
          distance > 0 ? Math.min(Math.max(-scroller.getBoundingClientRect().top / distance, 0), 1) : 0;
        position = projectPositionFromProgress(progress);
        const from = Math.floor(position);
        const to = Math.min(from + 1, stops.length - 1);
        const shift = stops[from] + (stops[to] - stops[from]) * (position - from);
        track.style.transform = `translate3d(${-shift}px, 0, 0)`;
      } else {
        track.style.transform = "";
      }
      pin.style.setProperty("--project-progress", String(position / PROJECT_STEPS));
      const active = Math.round(position);
      activeProjectRef.current = active;
      setActiveProject(active);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const remeasure = () => {
      measure();
      schedule();
    };

    remeasure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", remeasure);
    media.addEventListener("change", remeasure);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", remeasure);
      media.removeEventListener("change", remeasure);
    };
  }, []);

  useEffect(() => {
    if (!botOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => inputRef.current?.focus(), 120);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setBotOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [botOpen]);

  function askPortfolio(rawQuestion: string) {
    const value = rawQuestion.trim();
    if (!value) return;
    const reply = findBotReply(value);
    setMessages((current) => [...current, { role: "user", text: value }, reply]);
    setQuestion("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    askPortfolio(question);
  }

  function scrollToProject(index: number) {
    const scroller = projectScrollRef.current;
    const card = document.getElementById(projects[index].id);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";

    if (!scroller || !window.matchMedia(PROJECT_SCROLL_QUERY).matches) {
      card?.scrollIntoView({ behavior, block: "start" });
      return;
    }

    const distance = scroller.offsetHeight - window.innerHeight;
    const top = scroller.getBoundingClientRect().top + window.scrollY + projectProgressForIndex(index) * distance;
    window.scrollTo({ top, behavior });
  }

  function jumpToWork(id: string) {
    const projectIndex = projects.findIndex((project) => project.id === id);
    setBotOpen(false);
    if (projectIndex < 0) return;
    // Wait for the Ask Anmol panel to release the page scroll lock first.
    window.setTimeout(() => scrollToProject(projectIndex), 180);
  }

  // Keyboard users tabbing into a card that is off to the side: bring it into view.
  function handleProjectFocus(index: number) {
    if (index !== activeProjectRef.current && window.matchMedia(PROJECT_SCROLL_QUERY).matches) {
      scrollToProject(index);
    }
  }

  function toggleTheme() {
    const nextTheme = darkMode ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // Storage can be unavailable (private mode, blocked cookies); the toggle still works for this visit.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <main>
      <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`} aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Anmol Kumar, home">
          AK<span className="brand-dot">.</span>
        </a>
        <nav className="nav-links" aria-label="Portfolio sections">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="/anmol-kumar-resume.pdf" target="_blank" rel="noreferrer">Resume</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
            aria-pressed={darkMode}
          >
            <span className="theme-toggle-icon" aria-hidden="true">◐</span>
            <span className="theme-toggle-label">{darkMode ? "Light" : "Dark"}</span>
          </button>
          <button className="ask-button" type="button" onClick={() => setBotOpen(true)} aria-haspopup="dialog">
            <SearchIcon className="ask-search-icon" /> Ask Anmol
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />

        <div className="hero-copy">
          <p className="eyebrow hero-enter hero-enter-one">
            <span className="availability-dot" /> Bengaluru · Software engineer
          </p>
          <h1 className="hero-enter hero-enter-two">
            <span className="hero-name">Anmol Kumar</span>
            I BUILD WHAT I&apos;M CURIOUS ABOUT. <em>I LEARN WHAT IT TAKES.</em>
          </h1>
          <p className="hero-summary hero-enter hero-enter-three">
            Full-stack engineer working across AI, collaborative systems, developer
            tools, and thoughtful product experiences.
          </p>
          <div className="hero-actions hero-enter hero-enter-four">
            <a className="primary-action" href="#work">
              Explore selected work <span aria-hidden="true">↘</span>
            </a>
            <span className="hero-note">Open to meaningful engineering roles</span>
          </div>
        </div>

        <aside className="identity-card" aria-label="Introduction to Anmol Kumar">
          <div className="portrait-wrap">
            <img
              src="/anmol-kumar-introduction.jpg"
              alt="Pixel art portrait of Anmol Kumar smiling and wearing glasses"
            />
            <span className="portrait-index">01 / INTRO</span>
          </div>
          <div className="identity-meta">
            <div>
              <p className="identity-label">Currently building</p>
              <p>AI systems &amp; collaborative software</p>
            </div>
            <a href="mailto:anmolkumar2003.work@gmail.com">Let&apos;s talk ↗</a>
          </div>
        </aside>

        <div className="hero-rail" aria-hidden="true">
          <span>AI PRODUCTS</span>
          <span>REAL-TIME SYSTEMS</span>
          <span>FULL-STACK ENGINEERING</span>
        </div>
        <a className="scroll-cue" href="#work">
          <span>Scroll to enter</span><i aria-hidden="true" />
        </a>
      </section>

      <section className="manifesto reveal" aria-labelledby="manifesto-title">
        <p className="section-kicker">What I build</p>
        <h2 id="manifesto-title">
          Products where <span>intelligence</span> meets infrastructure—and every interaction has a reason.
        </h2>
        <div className="manifesto-notes">
          <p>From retrieval pipelines to WebRTC sessions.</p>
          <p>From system boundaries to the final responsive detail.</p>
        </div>
      </section>

      <section className="work-section" id="work" aria-labelledby="work-title">
        <div className="work-heading reveal">
          <div>
            <p className="section-kicker">Selected work · 2025—2026</p>
            <h2 id="work-title">Six systems.<br />Six kinds of proof.</h2>
          </div>
          <p>
            Each project is matched to the engineering question it answers best.
            Keep scrolling to move through them, or ask the portfolio for a direct route.
          </p>
        </div>

        <div
          className="projects-scroll"
          ref={projectScrollRef}
          style={{ "--project-scroll-units": PROJECT_SCROLL_UNITS } as React.CSSProperties}
        >
          <div className="projects-pin" ref={projectPinRef}>
            <div className="project-progress">
              <p className="project-progress-count">
                <span>{pad(activeProject + 1)} / {pad(projects.length)}</span>
              </p>
              <ol className="project-progress-list" aria-label="Jump to a project">
                {projects.map((project, index) => (
                  <li key={project.id}>
                    <button
                      type="button"
                      aria-current={index === activeProject ? "true" : undefined}
                      onClick={() => scrollToProject(index)}
                    >
                      {project.title}
                    </button>
                  </li>
                ))}
              </ol>
              <p className="project-scroll-hint" aria-hidden="true">Scroll ↓</p>
              <span className="project-progress-bar" aria-hidden="true"><i /></span>
            </div>

            <div className="projects-viewport">
              <div className="projects-track" ref={projectTrackRef}>
                {projects.map((project, index) => (
                  <article
                    className={`project-card project-${project.tone}`}
                    id={project.id}
                    key={project.id}
                    aria-label={`${project.title}, project ${index + 1} of ${projects.length}`}
                    onFocus={() => handleProjectFocus(index)}
                    onMouseEnter={(event) => setCardVideoPlaying(event.currentTarget, true)}
                    onMouseLeave={(event) => setCardVideoPlaying(event.currentTarget, false)}
                  >
                    <div className="project-copy">
                      <div className="project-number">{project.index} / {pad(projects.length)}</div>
                      <p className="project-eyebrow">{project.eyebrow}</p>
                      <h3>{project.title}</h3>
                      <p className="project-summary">{project.summary}</p>
                      <p className="project-proof"><span>Evidence</span>{project.proof}</p>
                      <ul className="skill-list" aria-label={`${project.title} technologies`}>
                        {project.skills.map((skill) => <li key={skill}>{skill}</li>)}
                      </ul>
                      <div className="project-links">
                        {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live product ↗</a>}
                        {project.repository && (
                          <a href={project.repository} target="_blank" rel="noreferrer">View repository ↗</a>
                        )}
                      </div>
                    </div>

                    {project.video ? (
                      <div className="project-visual has-video">
                        <div className="visual-topbar" aria-hidden="true">
                          <span>{project.interfaceLabel}</span><i /><i /><i />
                        </div>
                        <ProjectVideo title={project.title} video={project.video} />
                      </div>
                    ) : (
                    <div className="project-visual" aria-hidden="true">
                      <div className="visual-topbar">
                        <span>{project.interfaceLabel}</span><i /><i /><i />
                      </div>
                      <div className="visual-canvas">
                        <div className="visual-sidebar">
                          <i /><i /><i /><i />
                        </div>
                        <div className="visual-main">
                          <span className="visual-command">{project.title.toUpperCase()} / ACTIVE</span>
                          <div className="visual-lines"><i /><i /><i /><i /><i /></div>
                          <div className="visual-signal"><b /><b /><b /></div>
                        </div>
                      </div>
                    </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="capability-marquee" aria-label="Core engineering capabilities">
        <div className="marquee-track" aria-hidden="true">
          <span>AI PRODUCTS</span><i>✦</i><span>REAL-TIME SYSTEMS</span><i>✦</i>
          <span>DEVELOPER TOOLS</span><i>✦</i><span>FULL-STACK ARCHITECTURE</span><i>✦</i>
          <span>AI PRODUCTS</span><i>✦</i><span>REAL-TIME SYSTEMS</span><i>✦</i>
        </div>
      </section>

      <section className="experience-section" id="experience" aria-labelledby="experience-title">
        <div className="experience-intro reveal">
          <p className="section-kicker">Experience &amp; range</p>
          <h2 id="experience-title">Product-minded.<br />Systems-aware.</h2>
          <p>
            I like owning the complete path—from how data moves and fails to how
            the interface explains what just happened.
          </p>
        </div>

        <div className="timeline reveal">
          <article className="timeline-row">
            <p>Jun—Aug 2025</p>
            <div><h3>Software Engineering Intern</h3><span>Xapotech Systems · New Delhi</span></div>
            <p>
              Built an AI document Q&amp;A workflow: PDF ingestion, RAG retrieval, and grounded
              answers behind a full-stack interface. I later continued it independently as{" "}
              <button className="inline-link" type="button" onClick={() => jumpToWork("docask")}>
                DocAsk ↘
              </button>
            </p>
          </article>
          <article className="timeline-row">
            <p>2022—2026</p>
            <div><h3>B.Tech, Electronics &amp; Communication</h3><span>Bharati Vidyapeeth College of Engineering, Pune</span></div>
            <p>Engineering foundations with a growing specialization in software products, distributed interaction, and applied AI.</p>
          </article>
        </div>

        <div className="stack-grid reveal" aria-label="Technical skill groups">
          <div><p>Languages</p><h3>TypeScript, JavaScript, Python, Go, C++, Java</h3></div>
          <div><p>Product engineering</p><h3>React, Next.js, Node.js, Express, FastAPI</h3></div>
          <div><p>Systems &amp; data</p><h3>WebSockets, WebRTC, PostgreSQL, MongoDB, Redis</h3></div>
          <div><p>AI &amp; tooling</p><h3>RAG, Gemini, LangChain, Docker, Git, Postman</h3></div>
        </div>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title">
        <div className="about-copy reveal">
          <p className="section-kicker">About</p>
          <h2 id="about-title">Curious enough to go deep. Practical enough to ship.</h2>
          <p>
            I&apos;m Anmol, a software engineer drawn to products with difficult systems
            underneath and simple interactions on top. My work currently spans AI
            retrieval, collaborative software, networking, and secure full-stack architecture.
          </p>
          <div className="about-links">
            <a href="https://github.com/Anmol-001" target="_blank" rel="noreferrer"><GitHubIcon /><span>GitHub ↗</span></a>
            <a href="https://www.linkedin.com/in/anmol-kumar-17a292137/" target="_blank" rel="noreferrer"><LinkedInIcon /><span>LinkedIn ↗</span></a>
            <button type="button" onClick={() => setBotOpen(true)}>Ask about my work ✦</button>
          </div>
        </div>
      </section>

      <footer className="contact-section" id="contact">
        <p className="section-kicker">Have a problem worth building?</p>
        <h2>Let&apos;s make it<br /><em>work beautifully.</em></h2>
        <a className="contact-email" href="mailto:anmolkumar2003.work@gmail.com">anmolkumar2003.work@gmail.com ↗</a>
        <div className="footer-row">
          <span>© 2026 Anmol Kumar</span>
          <span>Bengaluru, India</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      {botOpen && (
        <div className="bot-layer" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setBotOpen(false)}>
          <section className="bot-panel" role="dialog" aria-modal="true" aria-labelledby="bot-title">
            <header className="bot-header">
              <div>
                <span className="bot-search-mark"><SearchIcon className="bot-search-icon" /></span>
                <div><p>Portfolio intelligence</p><h2 id="bot-title">Ask Anmol</h2></div>
              </div>
              <button type="button" onClick={() => setBotOpen(false)} aria-label="Close Ask Anmol">×</button>
            </header>

            <div className="bot-context">
              <span>Evidence mode</span>
              <p>Answers are limited to the projects, skills, and experience documented in this portfolio.</p>
            </div>

            <div className="bot-messages" aria-live="polite">
              {messages.map((message, index) => (
                <div className={`message message-${message.role}`} key={`${message.role}-${index}`}>
                  <span>{message.role === "bot" ? "AK / AI" : "YOU"}</span>
                  <p>{message.text}</p>
                  {message.role === "bot" && message.skills && (
                    <ul>{message.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                  )}
                  {message.role === "bot" && message.project && (
                    <button type="button" onClick={() => jumpToWork(message.project!.id)}>
                      See {message.project.title} <span>↘</span>
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="prompt-list" aria-label="Suggested questions">
              {prompts.map((prompt) => <button type="button" key={prompt} onClick={() => askPortfolio(prompt)}>{prompt}</button>)}
            </div>

            <form className="bot-form" onSubmit={handleSubmit}>
              <label htmlFor="portfolio-question">Ask a question about Anmol&apos;s work</label>
              <div>
                <input
                  ref={inputRef}
                  id="portfolio-question"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder="e.g. Has Anmol built with WebRTC?"
                  autoComplete="off"
                />
                <button type="submit" aria-label="Send question">↗</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";

type Project = {
  id: string;
  index: string;
  title: string;
  eyebrow: string;
  summary: string;
  proof: string;
  skills: string[];
  repository: string;
  live?: string;
  tone: string;
  interfaceLabel: string;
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
    id: "searchlight",
    index: "01",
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
  },
  {
    id: "docask",
    index: "03",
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
  },
  {
    id: "peerflow",
    index: "04",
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
  },
  {
    id: "spidey-tracker",
    index: "05",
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

const projectGroups = Array.from(
  { length: Math.ceil(projects.length / 2) },
  (_, groupIndex) => [
    projects[groupIndex * 2],
    projects[(groupIndex * 2 + 1) % projects.length],
  ],
);
const carouselProjectGroups = [
  projectGroups[projectGroups.length - 1],
  ...projectGroups,
  projectGroups[0],
];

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
    text: "Yes. DocAsk is the clearest evidence: a full-stack, retrieval-augmented PDF Q&A product with context-grounded responses, citations, authentication, and conversational memory.",
  },
  {
    terms: ["real-time", "realtime", "collaboration", "websocket", "webrtc", "developer tool", "go"],
    projectId: "meetspace",
    text: "MeetSpace is Anmol's strongest real-time systems example. It brings collaborative code editing, WebSocket synchronization, WebRTC voice, code execution, and workspace access control together.",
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

function findBotReply(question: string): BotReply {
  const normalized = question.toLowerCase();
  const route = botRoutes
    .map((candidate) => ({
      ...candidate,
      score: candidate.terms.filter((term) => normalized.includes(term)).length,
    }))
    .sort((a, b) => b.score - a.score)[0];

  if (!route || route.score === 0) {
    return {
      role: "bot",
      text: "I don't have enough verified portfolio evidence to answer that confidently. Try asking about Searchlight, AI, real-time collaboration, backend architecture, networking, or Anmol's featured projects.",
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
  const [activeProjectGroupIndex, setActiveProjectGroupIndex] = useState(0);
  const [carouselPosition, setCarouselPosition] = useState(1);
  const [carouselTransitionEnabled, setCarouselTransitionEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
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

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const useDarkTheme = savedTheme
      ? savedTheme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDarkMode(useDarkTheme);
    document.documentElement.dataset.theme = useDarkTheme ? "dark" : "light";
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

  function jumpToWork(id: string) {
    const projectIndex = projects.findIndex((project) => project.id === id);
    if (projectIndex >= 0) {
      const groupIndex = Math.floor(projectIndex / 2);
      setCarouselTransitionEnabled(false);
      setActiveProjectGroupIndex(groupIndex);
      setCarouselPosition(groupIndex + 1);
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => setCarouselTransitionEnabled(true)));
    }
    setBotOpen(false);
    window.setTimeout(() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }), 180);
  }

  function moveProject(direction: -1 | 1) {
    setCarouselTransitionEnabled(true);
    setActiveProjectGroupIndex((current) => (current + direction + projectGroups.length) % projectGroups.length);
    setCarouselPosition((current) => current + direction);
  }

  function finishProjectTransition() {
    if (carouselPosition !== 0 && carouselPosition !== projectGroups.length + 1) return;
    setCarouselTransitionEnabled(false);
    setCarouselPosition(carouselPosition === 0 ? projectGroups.length : 1);
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => setCarouselTransitionEnabled(true)));
  }

  function toggleTheme() {
    setDarkMode((current) => {
      const nextThemeIsDark = !current;
      document.documentElement.dataset.theme = nextThemeIsDark ? "dark" : "light";
      window.localStorage.setItem("portfolio-theme", nextThemeIsDark ? "dark" : "light");
      return nextThemeIsDark;
    });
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
            <h2 id="work-title">Five systems.<br />Five kinds of proof.</h2>
          </div>
          <p>
            Each project is matched to the engineering question it answers best.
            Move through the paired sets or ask the portfolio for a direct route.
          </p>
        </div>

        <div className="project-carousel" role="region" aria-roledescription="carousel" aria-label="Featured projects">
          <div className="project-carousel-controls">
            <p className="project-carousel-status" aria-live="polite" aria-atomic="true">
              <span>Set {String(activeProjectGroupIndex + 1).padStart(2, "0")} / {String(projectGroups.length).padStart(2, "0")}</span>
              {projectGroups[activeProjectGroupIndex].map((project) => project.title).join(" + ")}
            </p>
          </div>

          <div className="project-carousel-stage">
            <button
              className="project-carousel-arrow project-carousel-arrow-previous"
              type="button"
              onClick={() => moveProject(-1)}
              aria-label="Show previous project pair"
            >
              ←
            </button>

            <div className="project-carousel-viewport">
              <div
                className={`project-carousel-track ${carouselTransitionEnabled ? "" : "is-snapping"}`}
                onTransitionEnd={finishProjectTransition}
                style={{
                  transform: `translateX(-${carouselPosition * 100}%)`,
                }}
              >
              {carouselProjectGroups.map((projectGroup, index) => {
                const isClone = index === 0 || index === carouselProjectGroups.length - 1;
                const groupIndex = index - 1;
                const isHidden = isClone || groupIndex !== activeProjectGroupIndex;

                return (
                  <div
                    aria-hidden={isHidden}
                    aria-label={`Project set ${((groupIndex + projectGroups.length) % projectGroups.length) + 1} of ${projectGroups.length}`}
                    className="project-carousel-group"
                    inert={isHidden ? true : undefined}
                    key={`project-group-${index}`}
                    role="group"
                  >
                    {projectGroup.map((project, projectPosition) => {
                      const projectIndex = projects.findIndex((item) => item.id === project.id);
                      const hasCanonicalId = !isClone && groupIndex === Math.floor(projectIndex / 2);

                      return (
                        <article
                          className={`project-card project-${project.tone}`}
                          id={hasCanonicalId ? project.id : undefined}
                          key={`${project.id}-${index}-${projectPosition}`}
                        >
                          <div className="project-copy">
                            <div className="project-number">{project.index} / {String(projects.length).padStart(2, "0")}</div>
                            <p className="project-eyebrow">{project.eyebrow}</p>
                            <h3>{project.title}</h3>
                            <p className="project-summary">{project.summary}</p>
                            <p className="project-proof"><span>Evidence</span>{project.proof}</p>
                            <ul className="skill-list" aria-label={`${project.title} technologies`}>
                              {project.skills.map((skill) => <li key={skill}>{skill}</li>)}
                            </ul>
                            <div className="project-links">
                              {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live product ↗</a>}
                              <a href={project.repository} target="_blank" rel="noreferrer">View repository ↗</a>
                            </div>
                          </div>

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
                        </article>
                      );
                    })}
                  </div>
                );
              })}
              </div>
            </div>

            <button
              className="project-carousel-arrow project-carousel-arrow-next"
              type="button"
              onClick={() => moveProject(1)}
              aria-label="Show next project pair"
            >
              →
            </button>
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
            <p>Built an AI-powered document Q&amp;A workflow spanning RAG retrieval, grounded answers, and a full-stack product surface.</p>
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
        <div className="about-portrait reveal">
          <img src="/anmol-kumar-introduction.jpg" alt="Pixel art portrait of Anmol Kumar" />
          <span>ANMOL KUMAR · BENGALURU</span>
        </div>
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

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  CarFront,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  DraftingCompass,
  ExternalLink,
  Gamepad2,
  Github,
  Layers,
  Linkedin,
  Mail,
  Menu,
  Minus,
  Plus,
  Send,
  Sparkles,
  Terminal,
  Trophy,
  X,
} from "lucide-react";
import {
  achievements,
  certifications,
  experiences,
  hobbiesAndInterests,
  profile,
  projects,
  skillCategories,
} from "./data/portfolioData";
import TechLogo from "./components/TechLogo";

const NAV_ITEMS = [
  { id: "about", label: "About", code: "01" },
  { id: "experience", label: "Experience", code: "02" },
  { id: "work", label: "Work", code: "03" },
  { id: "skills", label: "Skills", code: "04" },
  { id: "recognition", label: "Awards", code: "05" },
  { id: "interests", label: "Interests", code: "06" },
  { id: "contact", label: "Contact", code: "07" },
];

const RAIL_SECTIONS = [
  { id: "home", code: "00", label: "Exhibition" },
  { id: "about", code: "01", label: "About" },
  { id: "experience", code: "02", label: "Experience" },
  { id: "work", code: "03", label: "Work" },
  { id: "skills", code: "04", label: "Skills" },
  { id: "recognition", code: "05", label: "Awards" },
  { id: "interests", code: "06", label: "Interests" },
  { id: "contact", code: "07", label: "Contact" },
];

const PROJECT_FILTERS = [
  { id: "all", label: "All Works" },
  { id: "featured", label: "Featured" },
];

const INTEREST_FILTERS = [
  { id: "all", label: "All (05)" },
  { id: "hands-on", label: "Hands-on Hobbies" },
  { id: "culture", label: "Off the Clock" },
];

const TERMINAL_COMMANDS = {
  whoami: [
    "VAISHNAVI D. — B.E. CSE (2024–2028) · Kongu Engineering College",
    "CGPA: 8.5 | Full Stack Web Developer · Google UX Design Certified",
  ],
  stack: [
    "LANGUAGES : Java · C++ · Python · JavaScript · Go",
    "FRONTEND  : React.js · HTML5 · CSS3 · Tailwind CSS · Bootstrap · Figma",
    "BACKEND   : Node.js · PHP · Flask · MySQL · MongoDB · Git · AWS (Basics)",
    "CORE CS   : OOP · DBMS · DSA · Computer Networks",
  ],
  awards: [
    "★ SIH 2026 & SIH 2025 — Pre-Finalist",
    "★ AlgoArena 2026 — 1st Prize · CodeFest '25 — 1st Prize",
    "★ KEC Mini Hackathon — 1st Prize · Technofest — 2nd Prize",
    "★ Spin & Solve (Timed DSA Challenge) — 3rd Prize",
  ],
  contact: [
    "EMAIL    : vyshk17@gmail.com",
    "PROFILES : github.com/Vyzh-17 · linkedin.com/in/vysh17 · leetcode.com/u/vyzh17",
  ],
};

function ProjectVisual({ visual, badge, year }) {
  return (
    <div className={`wall-art ${visual}`}>
      <span className="art-year-stamp">{year}</span>
      <span className="art-badge-stamp">{badge}</span>

      {visual === "gesture" && (
        <>
          <span className="orbit orbit-a" />
          <span className="orbit orbit-b" />
          <svg
            className="gesture-mesh"
            viewBox="0 0 180 120"
            aria-hidden="true"
          >
            <polyline
              points="35,90 58,62 72,32 88,58 106,24 120,60 142,42"
              fill="none"
              stroke="rgba(229,242,232,0.55)"
              strokeWidth="1.4"
              strokeDasharray="3 3"
            />
            {[
              [35, 90],
              [58, 62],
              [72, 32],
              [88, 58],
              [106, 24],
              [120, 60],
              [142, 42],
            ].map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="4"
                fill="#d8f0dd"
                stroke="#18272c"
                strokeWidth="1.5"
              />
            ))}
          </svg>
          <span className="hand-shape">✳</span>
          <small>REAL-TIME / VISION &amp; UX</small>
        </>
      )}

      {visual === "grid" && (
        <>
          <div className="case-blueprint" />
          <div className="case-lines" />
          <div className="scan-beam" />
          <span className="case-stamp">
            CASE
            <br />
            FILE_02
          </span>
          <small>SECURE / TRACEABLE</small>
        </>
      )}

      {visual === "market" && (
        <>
          <div className="weave-grid" />
          <div className="market-shapes">
            <i />
            <i />
            <i />
          </div>
          <small>MADE BY MANY HANDS</small>
        </>
      )}
      <span className="card-spotlight" aria-hidden="true" />
    </div>
  );
}

function WallCard({ project, onOpen, featuredSpread = false }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--rx", `${(-py * 6).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(px * 8).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${((py + 0.5) * 100).toFixed(1)}%`);
  };

  const resetTilt = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <button
      ref={cardRef}
      type="button"
      className={
        featuredSpread
          ? `wall-card ${project.tone} featured-spread`
          : `wall-card ${project.tone}`
      }
      onClick={() => onOpen(project)}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <ProjectVisual
        visual={project.visual}
        badge={project.badge}
        year={project.year}
      />

      <div className="wall-card-body">
        <div className="wall-card-meta">
          <span>
            {project.id} / {project.category}
          </span>
          <span className="inspect-cue">
            INSPECT CASE <ArrowUpRight size={14} />
          </span>
        </div>
        <strong>{project.title}</strong>
        <p className="wall-card-subtitle">{project.subtitle}</p>
        <p className="wall-card-desc">{project.description}</p>
        {featuredSpread && (
          <ul className="spread-highlights">
            {project.highlights.slice(0, 2).map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <div className="wall-card-stack">
          {project.stack.slice(0, featuredSpread ? 6 : 5).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
          {project.stack.length > (featuredSpread ? 6 : 5) && (
            <span>+{project.stack.length - (featuredSpread ? 6 : 5)}</span>
          )}
        </div>
      </div>
    </button>
  );
}

export default function App() {
  const [active, setActive] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selected, setSelected] = useState(null);
  const [modalTab, setModalTab] = useState("overview");
  const [menuOpen, setMenuOpen] = useState(false);

  // Interactive Hero Window state
  const [heroMode, setHeroMode] = useState("exhibition");
  const [terminalCmd, setTerminalCmd] = useState("whoami");

  // Interactive About Dossier state
  const [dossierTab, setDossierTab] = useState("links");

  // Interactive Filters & UI state
  const [projectFilter, setProjectFilter] = useState("all");
  const [skillFilter, setSkillFilter] = useState("all");
  const [highlightedSkill, setHighlightedSkill] = useState(null);
  const [expandedExp, setExpandedExp] = useState(0);
  const [activeAward, setActiveAward] = useState(0);
  const [interestFilter, setInterestFilter] = useState("all");
  const [activeInterest, setActiveInterest] = useState(null);
  const [copiedField, setCopiedField] = useState("");

  // Quick note composer in Contact
  const [noteName, setNoteName] = useState("");
  const [noteTopic, setNoteTopic] = useState("Internship / Role");
  const [noteBody, setNoteBody] = useState("");
  const [noteCopied, setNoteCopied] = useState(false);

  const heroRef = useRef(null);

  const goTo = (id) => {
    setActive(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const openProjectModal = (project) => {
    setModalTab("overview");
    setSelected(project);
  };

  const copyValue = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(""), 2000);
    } catch {
      setCopiedField("");
    }
  };

  // Scroll progress & active section spy
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);

      let current = "home";
      for (const sec of RAIL_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.38) {
          current = sec.id;
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll reveal animation
  useEffect(() => {
    const targets = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [projectFilter, skillFilter, interestFilter]);

  // Modal keyboard controls
  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "ArrowRight") {
        const idx = projects.findIndex((p) => p.id === selected.id);
        openProjectModal(projects[(idx + 1) % projects.length]);
      }
      if (e.key === "ArrowLeft") {
        const idx = projects.findIndex((p) => p.id === selected.id);
        openProjectModal(projects[(idx - 1 + projects.length) % projects.length]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  // Hero mouse 3D parallax
  const handleHeroPointerMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    el.style.setProperty("--mx", nx.toFixed(3));
    el.style.setProperty("--my", ny.toFixed(3));
    el.style.setProperty("--px", `${(((nx + 1) / 2) * 100).toFixed(1)}%`);
    el.style.setProperty("--py", `${(((ny + 1) / 2) * 100).toFixed(1)}%`);
  };

  const resetHeroPointer = () => {
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
  };

  const filteredProjects = useMemo(() => {
    if (projectFilter === "featured") return projects.filter((p) => p.featured);
    return projects;
  }, [projectFilter]);

  const visibleSkillGroups = useMemo(() => {
    if (skillFilter === "all") return skillCategories;
    return skillCategories.filter((cat) => cat.id === skillFilter);
  }, [skillFilter]);

  const filteredInterests = useMemo(() => {
    if (interestFilter === "all") return hobbiesAndInterests;
    return hobbiesAndInterests.filter((item) => item.group === interestFilter);
  }, [interestFilter]);

  const matchingProjectsForSkill = useMemo(() => {
    if (!highlightedSkill) return [];
    const term = highlightedSkill.toLowerCase();
    return projects.filter((p) =>
      p.stack.some(
        (s) =>
          s.toLowerCase().includes(term) ||
          term.includes(s.toLowerCase()) ||
          (term === "react.js" && s.toLowerCase().includes("mern")) ||
          (term === "node.js" && s.toLowerCase().includes("mern")) ||
          (term === "figma" && p.id === "01")
      )
    );
  }, [highlightedSkill]);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Portfolio] ${noteTopic}${noteName ? ` — from ${noteName}` : ""}`
    );
    const body = encodeURIComponent(
      `${noteBody || "Hi Vaishnavi, I saw your portfolio and would love to connect!"}\n\n${noteName ? `— ${noteName}` : ""
      }`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const copyQuickNote = async () => {
    const text = `To: ${profile.email}\nTopic: ${noteTopic}\nFrom: ${noteName || "Visitor"
      }\n\n${noteBody || "Hi Vaishnavi, I'd love to connect regarding an opportunity."}`;
    try {
      await navigator.clipboard.writeText(text);
      setNoteCopied(true);
      setTimeout(() => setNoteCopied(false), 2000);
    } catch {
      setNoteCopied(false);
    }
  };

  return (
    <main>
      <div className="grain" />
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
        aria-hidden="true"
      />

      {/* Floating Side Exhibition Rail */}
      <aside className="exhibition-rail" aria-label="Exhibition floor navigator">
        {RAIL_SECTIONS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            className={active === sec.id ? "rail-dot active" : "rail-dot"}
            onClick={() => goTo(sec.id)}
            title={`${sec.code} / ${sec.label}`}
          >
            <span>{sec.code}</span>
            <i />
          </button>
        ))}
      </aside>

      <header className="topbar">
        <a
          className="wordmark"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            goTo("home");
          }}
        >
          <span>V.</span> VAISHNAVI / PORTFOLIO
        </a>

        <div className="top-status">
          <i /> FULL STACK &amp; UX PORTFOLIO <span>INDIA · 2026</span>
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {NAV_ITEMS.map((item) => (
            <button
              type="button"
              key={item.id}
              className={active === item.id ? "active" : ""}
              onClick={() => goTo(item.id)}
            >
              {item.label}
            </button>
          ))}
          <a
            className="resume-link"
            href={profile.resumePath}
            target="_blank"
            rel="noreferrer"
          >
            RESUME <ArrowUpRight size={13} />
          </a>
        </nav>
      </header>

      {/* 00 / EXHIBITION HERO */}
      <section
        className="exhibition"
        id="home"
        ref={heroRef}
        onMouseMove={handleHeroPointerMove}
        onMouseLeave={resetHeroPointer}
      >
        <div className="hero-spotlight" aria-hidden="true" />

        <div className="gallery-backdrop">
          <div className="gallery-wall wall-left">
            <button
              type="button"
              className="ambient-panel panel-one"
              onClick={() => goTo("work")}
            >
              <span>01 / FULL STACK SYSTEMS</span>
              <b>
                Ideas
                <br />
                into form.
              </b>
              <div className="blueprint-lines" />
            </button>
            <button
              type="button"
              className="ambient-panel panel-two"
              onClick={() => goTo("skills")}
            >
              <span>02 / UX &amp; FRONTEND</span>
              <div className="chip-graphic">⌘</div>
              <b>
                Craft
                <br />
                the flow.
              </b>
            </button>
            <button
              type="button"
              className="ambient-panel panel-three"
              onClick={() => goTo("about")}
            >
              <span>03 / PROFILE</span>
              <div className="poster-orb" />
            </button>
          </div>

          <div className="gallery-wall wall-right">
            <button
              type="button"
              className="ambient-panel panel-four"
              onClick={() => goTo("experience")}
            >
              <span>04 / EXPERIENCE</span>
              <div className="wire-art" />
            </button>
            <button
              type="button"
              className="ambient-panel panel-five"
              onClick={() => goTo("recognition")}
            >
              <span>05 / RECOGNITION</span>
              <b>
                Curiosity
                <br />
                in motion.
              </b>
              <div className="blueprint-lines" />
            </button>
            <button
              type="button"
              className="ambient-panel panel-six"
              onClick={() => goTo("interests")}
            >
              <span>06 / HOBBIES</span>
              <div className="racing-stripe" />
            </button>
          </div>
        </div>

        <div className="hero-window">
          <div className="window-bar">
            <div className="window-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <span>VYSH.EXE / FULL STACK &amp; UX ARCHIVE</span>
            <div className="window-tabs" role="tablist" aria-label="Hero display mode">
              {[
                { id: "exhibition", label: "ORB" },
                { id: "telemetry", label: "STATS" },
                { id: "terminal", label: "CLI" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={heroMode === tab.id}
                  className={heroMode === tab.id ? "active" : ""}
                  onClick={() => setHeroMode(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="window-content">
            {heroMode === "exhibition" && (
              <>
                <div className="window-kicker">
                  FULL STACK DEVELOPER · UI/UX DESIGNER · AI
                </div>
                <div className="window-art">
                  <div className="topo topo-one" />
                  <div className="topo topo-two" />
                  <button
                    type="button"
                    className="core-orb"
                    onClick={() => setHeroMode("telemetry")}
                    title="Click to inspect live stats"
                  >
                    <span>V.</span>
                  </button>
                  <div className="crosshair">+</div>
                </div>
                <div className="window-bottom">
                  <span>
                    EXPLORING THE SPACE
                    <br />
                    BETWEEN CODE &amp; EXPERIENCE
                  </span>
                  <b>
                    Make
                    <br />
                    <em>something</em>
                    <br />
                    matter.
                  </b>
                </div>
              </>
            )}

            {heroMode === "telemetry" && (
              <div className="window-telemetry">
                <div className="window-kicker">LIVE PROFILE TELEMETRY // 2026</div>
                <div className="telemetry-grid">
                  <button type="button" onClick={() => goTo("about")}>
                    <span>CGPA (B.E. CSE)</span>
                    <strong>8.5</strong>
                    <small>Kongu Engineering College</small>
                  </button>
                  <button type="button" onClick={() => goTo("recognition")}>
                    <span>AWARDS &amp; WINS</span>
                    <strong>{achievements.length}×</strong>
                    <small>SIH 25/26 · AlgoArena · Hackathons</small>
                  </button>
                  <button type="button" onClick={() => goTo("recognition")}>
                    <span>CERTIFICATIONS</span>
                    <strong>03</strong>
                    <small>Java · Go · Google UX</small>
                  </button>
                  <button type="button" onClick={() => goTo("work")}>
                    <span>FEATURED APPS</span>
                    <strong>03</strong>
                    <small>Full Stack · AI · UX</small>
                  </button>
                </div>
              </div>
            )}

            {heroMode === "terminal" && (
              <div className="window-terminal">
                <div className="terminal-prompts">
                  {Object.keys(TERMINAL_COMMANDS).map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      className={terminalCmd === cmd ? "active" : ""}
                      onClick={() => setTerminalCmd(cmd)}
                    >
                      $ {cmd}
                    </button>
                  ))}
                </div>
                <div className="terminal-output">
                  <div className="terminal-line prompt">
                    <Terminal size={12} /> vysh@archive:~$ {terminalCmd}
                  </div>
                  {TERMINAL_COMMANDS[terminalCmd].map((line) => (
                    <div key={line} className="terminal-line">
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="window-glow" />
        </div>

        <div className="silhouette" aria-hidden="true">
          <div className="sil-head" />
          <div className="sil-body" />
          <div className="sil-leg left" />
          <div className="sil-leg right" />
        </div>
        <div className="floor-shadow" />

        <div className="hero-title">
          <div className="hero-index">
            PORTFOLIO / 2026 <span>— FULL STACK &amp; UX ARCHIVE</span>
          </div>
          <h1>
            The art of
            <br />
            <em>figuring it out.</em>
          </h1>
          <p>
            I’m Vaishnavi — I love developing and designing responsive full-stack web apps,
            human-centered UI/UX experiences, and practical AI systems.
          </p>
          <div className="hero-actions">
            <button type="button" onClick={() => goTo("work")}>
              Explore the work <ArrowUpRight size={15} />
            </button>
            <button type="button" className="quiet-action" onClick={() => goTo("about")}>
              About &amp; experience <ArrowDown size={14} />
            </button>
          </div>
        </div>

        <div className="hero-caption">
          <span>FIG. 001</span>
          <span>MOVE POINTER TO EXPLORE GALLERY</span>
        </div>
        <div className="side-note">
          SCROLL TO EXPLORE <span>↓</span>
        </div>
      </section>

      {/* 01 / ABOUT GALLERY */}
      <section className="intro section-pad" id="about">
        <div className="section-label">
          <span>01 / ABOUT</span>
          <span>FULL STACK · UI/UX · AI</span>
        </div>

        <div className="intro-grid" data-reveal="">
          <div className="intro-left">
            <h2>
              Curious by nature.
              <br />
              <em>Builder by instinct.</em>
            </h2>
            <p className="intro-lead">{profile.objective}</p>
            <p className="intro-subcopy">
              I really enjoy both developing and designing — moving smoothly from wireframes and
              user flows in Figma to React interfaces, REST APIs, applied AI pipelines, and
              databases that hold up in production.
            </p>

            <div className="quick-contact-pills">
              <button
                type="button"
                className="copy-pill"
                onClick={() => copyValue("email", profile.email)}
              >
                <Mail size={14} />
                <span>{profile.email}</span>
                {copiedField === "email" ? <Check size={13} /> : <Copy size={13} />}
              </button>
              <a
                className="copy-pill link-pill"
                href={profile.resumePath}
                target="_blank"
                rel="noreferrer"
              >
                <span>Open Resume PDF</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Dark Architectural Dossier Frame */}
          <div className="dossier-stage">
            <div className="dossier-frame">
            <div className="dossier-bar">
              <span>DOSSIER.SYS // VAISHNAVI D.</span>
              <div className="dossier-tabs">
                {[
                  { id: "links", label: "PROFILES" },
                  { id: "pillars", label: "PILLARS" },
                  { id: "education", label: "ACADEMICS" },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={dossierTab === t.id ? "active" : ""}
                    onClick={() => setDossierTab(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="dossier-banner">
              <img
                src="/images/studio-ux.jpg"
                alt="Full stack development and UI/UX design workspace"
                loading="lazy"
              />
              <span>STUDIO // DEVELOPING &amp; DESIGNING</span>
            </div>

            <div className="dossier-body">
              {dossierTab === "pillars" && (
                <div className="dossier-pillars">
                  {profile.pillars.map((pillar) => (
                    <div key={pillar.id} className="pillar-row">
                      <span>{pillar.id}</span>
                      <div>
                        <strong>{pillar.title}</strong>
                        <p>{pillar.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {dossierTab === "education" && (
                <div className="dossier-academics">
                  <div className="acad-badge">
                    <span>DEGREE TRACK</span>
                    <strong>{profile.education.degree}</strong>
                    <small>
                      {profile.education.school} · {profile.education.period}
                    </small>
                  </div>
                  <div className="acad-metrics">
                    <div>
                      <span>CGPA</span>
                      <b>{profile.education.cgpa}</b>
                    </div>
                    <div>
                      <span>CORE SUBJECTS</span>
                      <b>OOP · DBMS · DSA · CN</b>
                    </div>
                  </div>
                </div>
              )}

              {dossierTab === "links" && (
                <div className="dossier-links">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    <Github size={16} />
                    <div>
                      <b>GitHub</b>
                      <small>github.com/Vyzh-17</small>
                    </div>
                    <ArrowUpRight size={15} />
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    <Linkedin size={16} />
                    <div>
                      <b>LinkedIn</b>
                      <small>linkedin.com/in/vysh17</small>
                    </div>
                    <ArrowUpRight size={15} />
                  </a>
                  <a href={profile.leetcode} target="_blank" rel="noreferrer">
                    <Code2 size={16} />
                    <div>
                      <b>LeetCode</b>
                      <small>leetcode.com/u/vyzh17</small>
                    </div>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              )}
            </div>

            <div className="dossier-footer">
              <span>B.E. CSE · 2024–2028</span>
              <span>CGPA 8.5 // FULL STACK · UI/UX · AI</span>
            </div>
          </div>
          </div>
        </div>

        {/* Sculptural Exhibition Placards */}
        <div className="placard-grid" data-reveal="">
          <div className="placard">
            <span>01 / EDUCATION</span>
            <b>{profile.education.degree}</b>
            <small>{profile.education.school}</small>
          </div>
          <div className="placard">
            <span>02 / STANDING</span>
            <b>CGPA {profile.education.cgpa}</b>
            <small>2024 – 2028 Cohort</small>
          </div>
          <div className="placard">
            <span>03 / DISCIPLINE</span>
            <b>Full Stack / UI/UX &amp; AI</b>
            <small>Developing &amp; designing</small>
          </div>
          <div className="placard">
            <span>04 / CREDENTIAL</span>
            <b>Google UX Certified</b>
            <small>Figma &amp; Design Systems</small>
          </div>
        </div>
      </section>

      {/* 02 / EXPERIENCE TIMELINE */}
      <section className="experience-section section-pad" id="experience">
        <div className="section-label">
          <span>02 / EXPERIENCE</span>
          <span>SHIPPING IN THE REAL WORLD</span>
        </div>

        <div className="experience-header" data-reveal="">
          <h2>
            Hands-on roles &amp;
            <br />
            <em>industry training.</em>
          </h2>
          <p>Select any timeline card to inspect responsibilities and deliverables.</p>
        </div>

        <div className="experience-timeline" data-reveal="">
          {experiences.map((exp, idx) => {
            const isOpen = expandedExp === idx;
            return (
              <article
                key={exp.role}
                className={isOpen ? "timeline-card open" : "timeline-card"}
                onClick={() => setExpandedExp(isOpen ? -1 : idx)}
              >
                <div className="timeline-node" aria-hidden="true">
                  <span>{exp.index}</span>
                </div>

                <div className="timeline-content">
                  <div className="timeline-top">
                    <div className="timeline-meta">
                      <span className="exp-period">{exp.period}</span>
                      <span className="exp-type">{exp.type}</span>
                    </div>
                    <button
                      type="button"
                      className="exp-toggle"
                      aria-expanded={isOpen}
                      aria-label={isOpen ? "Collapse details" : "Expand details"}
                    >
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </button>
                  </div>

                  <h3>{exp.role}</h3>
                  <div className="exp-company">
                    {exp.type === "INTERNSHIP" ? (
                      <BriefcaseBusiness size={14} />
                    ) : exp.role.includes("Cloud") ? (
                      <Cpu size={14} />
                    ) : (
                      <Code2 size={14} />
                    )}
                    <b>{exp.company}</b>
                  </div>
                  <p>{exp.summary}</p>

                  <div className="exp-tags">
                    {exp.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  {isOpen && (
                    <ul className="exp-bullets">
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 03 / SELECTED WORK (FULL STACK & UX) */}
      <section className="work-section section-pad" id="work">
        <div className="section-label">
          <span>03 / SELECTED WORK</span>
          <span>FULL STACK PLATFORMS &amp; UX CASE STUDIES</span>
        </div>

        <div className="work-heading" data-reveal="">
          <div>
            <h2>
              Things I’ve
              <br />
              <em>put into the world.</em>
            </h2>
          </div>
          <div className="work-controls">
            <p>
              Full-stack web applications and accessible UX systems. Select any piece to inspect
              its architecture, highlights, and repository.
            </p>
            <div className="filter-bar" role="group" aria-label="Filter projects">
              {PROJECT_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={projectFilter === f.id ? "active" : ""}
                  onClick={() => setProjectFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="project-grid three-up" data-reveal="">
          {filteredProjects.map((project) => (
            <WallCard
              key={project.id}
              project={project}
              onOpen={openProjectModal}
            />
          ))}
        </div>
      </section>

      {/* 04 / TECHNICAL STACK (FULL STACK & UX CONCENTRATED) */}
      <section className="making-section section-pad" id="skills">
        <div className="section-label">
          <span>04 / TECHNICAL STACK</span>
          <span>FULL STACK ENGINEERING × UI/UX SYSTEMS</span>
        </div>

        <div className="making-heading" data-reveal="">
          <h2>
            The stack behind
            <br />
            <em>the interfaces.</em>
          </h2>
          <p>
            Core languages, frontend frameworks, UX tooling, backend engines, and databases. Click
            any skill chip to cross-reference featured projects.
          </p>
        </div>

        <div className="toolkit-console" data-reveal="">
          <div className="toolkit-header">
            <div className="toolkit-title">
              <Layers size={15} />
              <span>FULL STACK &amp; UX MATRIX</span>
              <small>Click any skill to highlight matching projects</small>
            </div>
            <div className="toolkit-tabs" role="group" aria-label="Filter skills by category">
              <button
                type="button"
                className={skillFilter === "all" ? "active" : ""}
                onClick={() => setSkillFilter("all")}
              >
                ALL ({skillCategories.reduce((acc, c) => acc + c.items.length, 0)})
              </button>
              {skillCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={skillFilter === cat.id ? "active" : ""}
                  onClick={() => setSkillFilter(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {highlightedSkill && (
            <div className="skill-match-banner">
              <span>
                ACTIVE SKILL: <strong>{highlightedSkill}</strong>
                {matchingProjectsForSkill.length > 0
                  ? ` — featured in ${matchingProjectsForSkill.map((p) => p.title).join(", ")}`
                  : " — core Full Stack & CS foundation"}
              </span>
              <div className="banner-actions">
                {matchingProjectsForSkill.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => openProjectModal(proj)}
                  >
                    Inspect {proj.title} <ArrowUpRight size={12} />
                  </button>
                ))}
                <button
                  type="button"
                  className="clear-skill"
                  onClick={() => setHighlightedSkill(null)}
                  aria-label="Clear selected skill"
                >
                  <X size={13} />
                </button>
              </div>
            </div>
          )}

          <div className="toolkit-rows">
            {visibleSkillGroups.map((group) => (
              <div key={group.id} className="skill-ribbon">
                <div className="skill-cat-meta">
                  <span>{group.label}</span>
                  <small>{group.items.length} ITEMS</small>
                </div>
                <div className="skill-chips">
                  {group.items.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={highlightedSkill === item ? "skill-chip active" : "skill-chip"}
                      onClick={() =>
                        setHighlightedSkill(highlightedSkill === item ? null : item)
                      }
                    >
                      <TechLogo name={item} />
                      <span>{item}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 / RECOGNITION & CERTIFICATIONS */}
      <section className="recognition section-pad" id="recognition">
        <div className="section-label">
          <span>05 / RECOGNITION &amp; CREDENTIALS</span>
          <span>HACKATHONS, AWARDS &amp; CERTIFICATIONS</span>
        </div>

        <div className="recognition-grid" data-reveal="">
          <div className="recognition-intro">
            <h2>
              Milestones
              <br />
              <em>along the way.</em>
            </h2>
            <p className="recognition-sub">
              Competitive hackathons, project &amp; paper presentations, timed DSA contests, and
              verified certifications across Full Stack Java, Go, and Google UX Design.
            </p>
            <div className="recognition-stats three-up">
              <div>
                <strong>05</strong>
                <span>Hackathons</span>
              </div>
              <div>
                <strong>05</strong>
                <span>Project Presentations</span>
              </div>
              <div>
                <strong>02</strong>
                <span>Paper Presentations</span>
              </div>
            </div>
            <div className="recognition-stats">
              <div>
                <strong>{String(achievements.length).padStart(2, "0")}</strong>
                <span>Awards &amp; Honors</span>
              </div>
              <div>
                <strong>{String(certifications.length).padStart(2, "0")}</strong>
                <span>Verified Certs</span>
              </div>
            </div>

            {(() => {
              const activeHonor = achievements[activeAward] || achievements[0];
              return (
                <div className="honor-inspector">
                  <div className="honor-bar">
                    <span>HONOR.LOG // {activeHonor.code}</span>
                    <em>{activeHonor.highlight}</em>
                  </div>
                  <div className="honor-body">
                    <Trophy size={20} />
                    <div>
                      <strong>{activeHonor.title}</strong>
                      <p>{activeHonor.detail}</p>
                      <small>{activeHonor.date}</small>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

          <div className="plaques-grid">
            {achievements.map((item, idx) => {
              const tierClass =
                item.highlight === "1ST PLACE"
                  ? "tier-gold"
                  : item.highlight === "NATIONAL"
                  ? "tier-national"
                  : item.highlight === "2ND PLACE"
                  ? "tier-silver"
                  : "tier-bronze";
              return (
                <button
                  key={item.title}
                  type="button"
                  className={
                    activeAward === idx
                      ? `plaque-card ${tierClass} active`
                      : `plaque-card ${tierClass}`
                  }
                  onClick={() => setActiveAward(idx)}
                >
                  <div className="plaque-top">
                    <span>{item.code}</span>
                    <em>{item.highlight}</em>
                  </div>
                  <div className="plaque-mid">
                    <Trophy size={18} />
                    <div>
                      <b>{item.title}</b>
                      <small>{item.detail}</small>
                    </div>
                  </div>
                  <div className="plaque-date">{item.date}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="certifications-wrap" data-reveal="">
          <div className="cert-header">
            <span>
              <Award size={15} /> VERIFIED CREDENTIAL FOLIOS
            </span>
            <small>2025 — 2026</small>
          </div>
          <div className="cert-grid">
            {certifications.map((cert) => (
              <article key={cert.title} className="cert-card">
                <div className="cert-top">
                  <span>{cert.code}</span>
                  <Sparkles size={14} />
                </div>
                <h3>{cert.title}</h3>
                <b>{cert.issuer}</b>
                <p>{cert.focus}</p>
                <div className="cert-footer">
                  <span>ISSUED {cert.date}</span>
                  <i>VERIFIED</i>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06 / HOBBIES & INTERESTS (EYE-CATCHING COLLECTOR'S DECK) */}
      <section className="personal section-pad" id="interests">
        <div className="section-label">
          <span>06 / HOBBIES &amp; INTERESTS</span>
          <span>TACTILE TINKERING &amp; OFF THE CLOCK</span>
        </div>

        <div className="personal-heading" data-reveal="">
          <div>
            <h2>
              Beyond the browser:
              <br />
              <em>hobbies &amp; curiosities.</em>
            </h2>
          </div>
          <div className="interests-controls">
            <p>
              Hands-on electronics &amp; 3D making alongside survival horror games, Formula 1, and
              comic storytelling. Click any card to inspect its curator note.
            </p>
            <div className="interests-bar">
              <div className="filter-bar" role="group" aria-label="Filter hobbies and interests">
                {INTEREST_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={interestFilter === f.id ? "active" : ""}
                    onClick={() => setInterestFilter(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="surprise-btn"
                onClick={() => {
                  setInterestFilter("all");
                  const next =
                    hobbiesAndInterests[
                      Math.floor(Math.random() * hobbiesAndInterests.length)
                    ];
                  setActiveInterest(next.id);
                }}
              >
                <Sparkles size={13} /> Surprise Pick
              </button>
            </div>
          </div>
        </div>

        <div
          className={
            interestFilter === "all"
              ? "personal-grid bento-5"
              : interestFilter === "hands-on"
              ? "personal-grid two-up"
              : "personal-grid three-up"
          }
          data-reveal=""
        >
          {filteredInterests.map((item) => {
            const revealed = activeInterest === item.id;
            return (
              <button
                key={item.id}
                type="button"
                style={{ "--hobby-c": item.accent }}
                className={
                  revealed
                    ? `personal-card ${item.kind} revealed`
                    : `personal-card ${item.kind}`
                }
                onClick={() => setActiveInterest(revealed ? null : item.id)}
              >
                <div className="hobby-tape" aria-hidden="true" />
                <div className="personal-visual" aria-hidden="true">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="visual-badges">
                    <span>{item.tag}</span>
                    <em>★ {item.favorite}</em>
                  </div>
                </div>
                <div className="personal-top">
                  <div className="personal-icon">
                    {item.kind === "hardware" && <Cpu size={19} />}
                    {item.kind === "fabrication" && <DraftingCompass size={19} />}
                    {item.kind === "games" && <Gamepad2 size={19} />}
                    {item.kind === "racing" && <CarFront size={19} />}
                    {item.kind === "comics" && <span className="comic-mark">✦</span>}
                  </div>
                  <span className="personal-idx">FIG. 06.{item.id}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="personal-note">
                  <span>{revealed ? item.secretNote : "Tap to open curator note"}</span>
                  <ArrowUpRight size={14} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 07 / CONTACT */}
      <footer className="contact-section section-pad" id="contact">
        <div className="section-label">
          <span>07 / CONTACT</span>
          <span>HAVE A GOOD IDEA? LET’S BUILD IT.</span>
        </div>

        <div className="contact-grid" data-reveal="">
          <div className="contact-lead">
            <div className="dispatch-status">
              <i /> OPEN TO FULL STACK &amp; UI/UX INTERNSHIPS AND ROLES
            </div>
            <h2>
              Let’s make
              <br />
              <em>something matter.</em>
            </h2>

            <div className="contact-direct">
              <a className="email-cta" href={`mailto:${profile.email}`}>
                {profile.email} <ArrowUpRight size={18} />
              </a>
              <div className="contact-copy-row">
                <button
                  type="button"
                  className="inline-copy-btn"
                  onClick={() => copyValue("footer-email", profile.email)}
                >
                  {copiedField === "footer-email" ? (
                    <>
                      <Check size={14} /> Copied Email
                    </>
                  ) : (
                    <>
                      <Copy size={14} /> Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="quick-composer">
            <div className="composer-head">
              <span>DISPATCH // QUICK MESSAGE</span>
              <small>Launch draft or copy formatted note</small>
            </div>
            <div className="topic-pills">
              {["Internship / Role", "Full Stack Project", "UI/UX Collaboration"].map(
                (topic) => (
                  <button
                    key={topic}
                    type="button"
                    className={noteTopic === topic ? "active" : ""}
                    onClick={() => setNoteTopic(topic)}
                  >
                    {topic}
                  </button>
                )
              )}
            </div>
            <input
              type="text"
              placeholder="Your name (optional)"
              value={noteName}
              onChange={(e) => setNoteName(e.target.value)}
            />
            <textarea
              rows={3}
              placeholder="Tell me about the project, team, or role..."
              value={noteBody}
              onChange={(e) => setNoteBody(e.target.value)}
            />
            <div className="composer-actions">
              <a className="send-btn" href={buildMailtoHref()}>
                <Send size={14} /> Launch Email Draft
              </a>
              <button type="button" className="copy-note-btn" onClick={copyQuickNote}>
                {noteCopied ? (
                  <>
                    <Check size={14} /> Copied!
                  </>
                ) : (
                  <>
                    <Copy size={14} /> Copy Note
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>VAISHNAVI D. / FULL STACK · UI/UX</span>
          <div>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={13} /> GITHUB
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={13} /> LINKEDIN
            </a>
            <a href={profile.leetcode} target="_blank" rel="noreferrer">
              LEETCODE <ArrowUpRight size={13} />
            </a>
            <a href={profile.resumePath} target="_blank" rel="noreferrer">
              RESUME PDF <ArrowUpRight size={13} />
            </a>
          </div>
          <span>MADE WITH CURIOSITY © 2026</span>
        </div>
      </footer>

      {/* Project Case Study Modal */}
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className={`modal-banner ${selected.tone}`}>
              <ProjectVisual
                visual={selected.visual}
                badge={selected.badge}
                year={selected.year}
              />
            </div>

            <div className="modal-content">
              <div className="modal-header-row">
                <div>
                  <span className="modal-kicker">
                    {selected.id} / {selected.category} · {selected.year}
                  </span>
                  <h2>{selected.title}</h2>
                  <p className="modal-subtitle">{selected.subtitle}</p>
                </div>
                <div className="modal-tabs" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={modalTab === "overview"}
                    className={modalTab === "overview" ? "active" : ""}
                    onClick={() => setModalTab("overview")}
                  >
                    OVERVIEW
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={modalTab === "architecture"}
                    className={modalTab === "architecture" ? "active" : ""}
                    onClick={() => setModalTab("architecture")}
                  >
                    ARCHITECTURE
                  </button>
                </div>
              </div>

              {modalTab === "overview" ? (
                <>
                  <p>{selected.description}</p>
                  <div className="modal-highlights">
                    <span>KEY HIGHLIGHTS</span>
                    <ul>
                      {selected.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <div className="modal-arch">
                  {selected.architecture.map((node, i) => (
                    <div key={node.layer} className="arch-node">
                      <span>0{i + 1}</span>
                      <div>
                        <b>{node.layer}</b>
                        <p>{node.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="modal-stack">
                {selected.stack.map((item) => (
                  <b key={item}>{item}</b>
                ))}
              </div>

              <div className="modal-footer">
                <a href={selected.href} target="_blank" rel="noreferrer">
                  {selected.repoLabel || "View GitHub Profile"} <ExternalLink size={15} />
                </a>
                <div className="modal-nav">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = projects.findIndex((p) => p.id === selected.id);
                      openProjectModal(
                        projects[(idx - 1 + projects.length) % projects.length]
                      );
                    }}
                    aria-label="Previous project"
                  >
                    <ChevronLeft size={16} /> Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = projects.findIndex((p) => p.id === selected.id);
                      openProjectModal(projects[(idx + 1) % projects.length]);
                    }}
                    aria-label="Next project"
                  >
                    Next <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

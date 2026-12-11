import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Cpu,
  ExternalLink,
  Search,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  PROFILE_META,
  PROJECTS,
  RESEARCH_NOTES,
  SKILL_GROUPS,
  SOCIAL_LINKS,
} from "./data/hubData";
import { countByCategory, filterResearchNotes, totalReadMinutes } from "./engine/hubEngine";
import type { ResearchCategory, ResearchNote } from "./engine/types";
import { ResearchModal } from "./components/ResearchModal";

const CATEGORIES: ResearchCategory[] = [
  "All",
  "AI Agents",
  "Backend",
  "DevSecOps",
  "Infra",
];

export function App() {
  const [category, setCategory] = useState<ResearchCategory>("All");
  const [query, setQuery] = useState("");
  const [activeNote, setActiveNote] = useState<ResearchNote | null>(null);

  const categoryCounts = useMemo(() => countByCategory(RESEARCH_NOTES), []);
  const filteredNotes = useMemo(
    () => filterResearchNotes(RESEARCH_NOTES, { category, query }),
    [category, query]
  );
  const totalMinutes = useMemo(() => totalReadMinutes(RESEARCH_NOTES), []);

  return (
    <div className="min-h-screen bg-obsidian text-ivory ambient-glow">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-champagne/35 bg-champagne/10 font-mono text-xs font-semibold text-champagne">
              RB
            </span>
            <span className="text-sm font-semibold tracking-wide text-ivory">
              {PROFILE_META.brand}
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-medium text-ivory/70 md:flex">
            <a href="#projects" className="transition hover:text-champagne">
              Projects
            </a>
            <a href="#research" className="transition hover:text-champagne">
              Research Lab
            </a>
            <a href="#skills" className="transition hover:text-champagne">
              Skills
            </a>
            <a href="#connect" className="transition hover:text-champagne">
              Connect
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="https://x.com/bronit381"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-ivory/85 transition hover:border-champagne/40 hover:text-champagne"
            >
              X @bronit381
            </a>
            <a
              href="https://www.instagram.com/rbslayertech_updates/"
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-lg border border-champagne/35 bg-champagne/15 px-3 py-1.5 font-mono text-xs font-medium text-champagne transition hover:bg-champagne/25 sm:inline-flex"
            >
              IG @rbslayertech_updates
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5 pb-20 pt-10 md:pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface/80 p-6 md:p-10">
          <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
            <div className="flex flex-col items-start gap-4 md:items-center">
              <img
                src="./avatar.png"
                alt="Ronit Bhattacharjee"
                className="h-28 w-28 rounded-2xl border border-champagne/35 object-cover shadow-lg md:h-36 md:w-36"
              />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-champagne/30 bg-champagne/10 px-3 py-1 font-mono text-[11px] text-champagne">
                <Sparkles className="h-3 w-3" />
                Open to Backend / AI Roles
              </span>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">
                {PROFILE_META.brand} · {PROFILE_META.location}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-ivory md:text-4xl">
                {PROFILE_META.name}
              </h1>
              <p className="mt-1.5 text-base font-medium text-ivory/85 md:text-lg">
                {PROFILE_META.role} ·{" "}
                <span className="text-ivory/60">{PROFILE_META.education}</span>
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/75 md:text-base">
                {PROFILE_META.tagline}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {PROFILE_META.credentials.map((cred) => (
                  <span
                    key={cred}
                    className="rounded-lg border border-white/10 bg-obsidian/70 px-3 py-1.5 text-xs text-ivory/80"
                  >
                    {cred}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#research"
                  className="inline-flex items-center gap-2 rounded-xl bg-champagne px-4 py-2.5 text-xs font-semibold text-obsidian transition hover:bg-amberWarm"
                >
                  <BookOpen className="h-4 w-4" />
                  Read Research Notes
                </a>
                <a
                  href="https://github.com/prorb23"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-ivory transition hover:border-champagne/40 hover:text-champagne"
                >
                  <Code2 className="h-4 w-4" />
                  GitHub (@prorb23)
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Live Telemetry Strip */}
          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4">
            <div className="rounded-xl border border-white/5 bg-obsidian/50 p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-ivory/50">
                Shipped Builds
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-ivory tabular-nums">
                {PROJECTS.length}
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-obsidian/50 p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-ivory/50">
                Research Briefs
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-champagne tabular-nums">
                {RESEARCH_NOTES.length}
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-obsidian/50 p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-ivory/50">
                Reading Volume
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-ivory tabular-nums">
                {totalMinutes} min
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-obsidian/50 p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-ivory/50">
                LeetCode Streak
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-champagne tabular-nums">
                100+ Days
              </p>
            </div>
          </div>
        </section>

        {/* Flagship Projects */}
        <section id="projects" className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-champagne">
                Engineering Work
              </p>
              <h2 className="mt-1 text-2xl font-bold text-ivory">
                Systems & AI Agent Builds
              </h2>
            </div>
            <a
              href="https://github.com/prorb23"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-ivory/70 transition hover:text-champagne"
            >
              All repositories <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-surface/75 p-6 transition hover:border-champagne/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-champagne/30 bg-champagne/10 px-2.5 py-0.5 font-mono text-[11px] text-champagne">
                      {project.status}
                    </span>
                    <span className="text-xs text-ivory/55">{project.role}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-ivory">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/75">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-ivory/75">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-obsidian/70 px-2 py-0.5 font-mono text-[11px] text-ivory/75"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-champagne hover:underline"
                    >
                      Repo <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Research & Findings Lab */}
        <section id="research" className="mt-14">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-champagne">
                RBslayerTech Research Lab
              </p>
              <h2 className="mt-1 text-2xl font-bold text-ivory">
                Findings, Benchmarks & Updates
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ivory/45" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Docker, n8n, Spring..."
                aria-label="Search research notes"
                className="w-full rounded-xl border border-white/10 bg-surface py-2 pl-9 pr-3 text-xs text-ivory placeholder:text-ivory/40 focus:border-champagne/50 focus:outline-none"
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? "border-champagne bg-champagne text-obsidian"
                      : "border-white/10 bg-surface text-ivory/75 hover:border-champagne/40 hover:text-ivory"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? "text-obsidian/80" : "text-ivory/50"
                    }`}
                  >
                    {categoryCounts[cat]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Notes Grid */}
          {filteredNotes.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-white/10 bg-surface/60 p-8 text-center text-sm text-ivory/60">
              No research notes match "{query}". Try clearing your search filter.
            </div>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {filteredNotes.map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setActiveNote(note)}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-surface/75 p-5 text-left transition hover:border-champagne/40 hover:bg-surfaceElevated"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-champagne">
                        {note.category}
                      </span>
                      <span className="font-mono text-ivory/50 tabular-nums">
                        {note.date} · {note.readMinutes}m
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold leading-snug text-ivory transition group-hover:text-champagne">
                      {note.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ivory/70">
                      {note.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {note.stack.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-ivory/65"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-champagne">
                      Read brief <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Skills Matrix */}
        <section id="skills" className="mt-14">
          <p className="font-mono text-xs uppercase tracking-widest text-champagne">
            Technical Stack
          </p>
          <h2 className="mt-1 text-2xl font-bold text-ivory">
            Core Capabilities
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group, index) => {
              const Icon = [Server, Cpu, Terminal, Code2][index % 4];
              return (
                <div
                  key={group.id}
                  className="rounded-2xl border border-white/10 bg-surface/75 p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-champagne" />
                    <h3 className="text-sm font-semibold text-ivory">
                      {group.title}
                    </h3>
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-obsidian/70 px-2.5 py-1 text-xs text-ivory/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Connect Footer */}
        <section
          id="connect"
          className="mt-14 rounded-3xl border border-champagne/25 bg-surface/90 p-6 md:p-8"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-champagne">
                Connect & Follow @RBslayerTech
              </p>
              <h2 className="mt-1 text-xl font-bold text-ivory md:text-2xl">
                Building in public across backend & open-source AI
              </h2>
              <p className="mt-1.5 text-sm text-ivory/70">
                Open to software engineering, backend, and AI systems roles or technical collaborations.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-obsidian/70 px-3.5 py-2.5 text-xs transition hover:border-champagne/45 hover:text-champagne"
                >
                  <span>
                    <span className="block text-[10px] uppercase tracking-wider text-ivory/45">
                      {link.label}
                    </span>
                    <span className="font-mono font-medium">{link.handle}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-champagne" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <ResearchModal note={activeNote} onClose={() => setActiveNote(null)} />
    </div>
  );
}

export default App;

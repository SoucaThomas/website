"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { getProjects, getExperience, type Experience } from "@/lib/data";
import type { Project } from "@/lib/github";
import { Reveal } from "@/components/reveal";
import { ExternalLink, ArrowUp, Download, ArrowRight, ArrowUpRight, Moon, Sun } from "lucide-react";

const NAV_ITEMS = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
];

const STACK_ROWS: string[][] = [
  ["Next.js", "React", "React Native", "TypeScript", "Tailwind", "Swift", "Flutter", "JavaScript", "C++", "C#", "C"],
  ["Node.js", "NestJS", "Prisma", "PostgreSQL", "MongoDB", "Convex", "Docker", "AWS", "Git", "Linux", "CI/CD"],
];

const CURRENTLY = [
  { label: "Building", value: "a UAV flight controller", detail: "bare-metal STM32 + FreeRTOS" },
  { label: "Shipping", value: "Krumb", detail: "AI recipe extraction" },
  { label: "Building", value: "Kleer", detail: "SSM compliance SaaS" },
];

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    setProjects(getProjects());
    setExperience(getExperience());
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
      const sections = ["projects", "experience"];
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <div className="min-h-screen">
      <FloatingNav activeSection={activeSection} onNavigate={scrollToSection} />

      {/* =============================================
          HERO — type is the hero, full viewport
          ============================================= */}
      <section className="relative flex min-h-[100svh] flex-col justify-center px-6 pb-16 pt-28 lg:px-10 lg:pb-24">
        <div className="mx-auto w-full max-w-7xl">
          <p
            className="hero-rise text-sm font-semibold tracking-tight text-[var(--color-text-secondary)]"
            style={{ ["--rise-delay" as string]: "40ms" }}
          >
            Full-Stack Developer &amp; Co-Founder, based in Romania
          </p>

          <h1
            className="hero-rise mt-5 font-extrabold uppercase leading-[0.82] tracking-[-0.035em]"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(3.5rem, 13vw, 11rem)",
              ["--rise-delay" as string]: "110ms",
            }}
          >
            Souca
            <br />
            Thomas
          </h1>

          <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[1fr,auto] lg:items-end lg:gap-16">
            <div
              className="hero-rise max-w-xl"
              style={{ ["--rise-delay" as string]: "220ms" }}
            >
              <p className="text-lg leading-relaxed text-[var(--color-text-secondary)]">
                I build products from zero to launch: marketplace platforms, AI-powered tools,
                consumer apps, and even bare-metal firmware. Co-founder of TSC.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <button
                  onClick={() => scrollToSection("#projects")}
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold text-[var(--color-on-ink)] transition-transform duration-300 ease-out hover:-translate-y-0.5"
                >
                  See my work
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
                </button>
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] underline-offset-4 transition-colors duration-200 hover:text-[var(--color-text)] hover:underline"
                >
                  <Download className="h-4 w-4" />
                  Resume
                </a>
              </div>
            </div>

            {/* Currently — quiet counterweight */}
            <dl
              className="hero-rise grid gap-4 border-t border-[var(--color-border)] pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
              style={{ ["--rise-delay" as string]: "300ms" }}
            >
              {CURRENTLY.map((item) => (
                <div key={item.value} className="flex flex-col">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-sm text-[var(--color-text-secondary)]">
                    <span className="font-semibold text-[var(--color-text)]">{item.value}</span>
                    <span className="text-[var(--color-text-muted)]">, {item.detail}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* =============================================
          SELECTED WORK — showcase, not a card wall
          ============================================= */}
      <section id="projects" className="scroll-mt-24 px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeader label="Selected Work" title="Products I've built">
              From AI recipe extraction to marketplace platforms and flight firmware. Real
              production work, used by real people.
            </SectionHeader>
          </Reveal>

          <div className="mt-14 border-t border-[var(--color-border)] lg:mt-20">
            {featuredProjects.map((project, i) => (
              <Reveal key={project.id}>
                <FeaturedProjectRow project={project} flip={i % 2 === 1} />
              </Reveal>
            ))}
          </div>

          {otherProjects.length > 0 && (
            <div className="mt-20">
              <Reveal>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                  More projects
                </p>
              </Reveal>
              <div className="mt-6 grid gap-x-10 sm:grid-cols-2">
                {otherProjects.map((project) => (
                  <Reveal key={project.id}>
                    <CompactProjectRow project={project} />
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =============================================
          EXPERIENCE — sticky header + timeline
          ============================================= */}
      <section id="experience" className="scroll-mt-24 px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-[1fr,2fr] lg:gap-24">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <SectionHeader label="Experience" title={<>Where I&apos;ve worked</>}>
                  From founding my own company to shipping revenue features at high-growth startups.
                </SectionHeader>
              </Reveal>
            </div>

            <div>
              {experience.map((exp, i) => (
                <Reveal key={i}>
                  <ExperienceRow experience={exp} isLast={i === experience.length - 1} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          TECHNOLOGIES — full-bleed scrolling marquee
          ============================================= */}
      <section className="overflow-hidden border-y border-[var(--color-border)] bg-[var(--color-bg-elevated)] py-16 lg:py-20">
        <div className="mx-auto mb-9 max-w-7xl px-6 lg:mb-12 lg:px-10">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              Stack
            </p>
            <p className="mt-3 max-w-md text-base text-[var(--color-text-secondary)]">
              The tools I reach for, from the browser down to the metal.
            </p>
          </Reveal>
        </div>
        <div className="flex flex-col gap-3 lg:gap-4">
          <TechMarquee items={STACK_ROWS[0]} duration="48s" />
          <TechMarquee items={STACK_ROWS[1]} duration="56s" reverse />
        </div>
      </section>

      {/* =============================================
          CONTACT — statement close
          ============================================= */}
      <section id="contact" className="scroll-mt-24 px-6 py-24 lg:px-10 lg:py-36">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="grid items-end gap-12 lg:grid-cols-[2fr,1fr]">
              <div>
                <h2
                  className="font-bold tracking-[-0.03em]"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(2.5rem, 7vw, 5rem)",
                    lineHeight: 1.02,
                  }}
                >
                  Let&apos;s build
                  <br />
                  something together
                </h2>
                <p className="mt-6 max-w-md text-base text-[var(--color-text-secondary)]">
                  Always open to interesting projects and collaborations. Drop me a line.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="mailto:thomassouca@gmail.com"
                    className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold text-[var(--color-on-ink)] transition-transform duration-300 ease-out hover:-translate-y-0.5"
                  >
                    thomassouca@gmail.com
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href="/resume.pdf"
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-strong)] px-6 py-3 text-sm font-semibold text-[var(--color-text-secondary)] transition-colors duration-200 hover:border-[var(--color-text)] hover:text-[var(--color-text)]"
                  >
                    <Download className="h-4 w-4" />
                    Resume
                  </a>
                </div>
              </div>
              <div className="flex flex-col gap-2 lg:items-end lg:text-right">
                <TextLink href="https://github.com/SoucaThomas">github.com/SoucaThomas</TextLink>
                <TextLink href="mailto:thomas@souca.dev">thomas@souca.dev</TextLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between text-xs text-[var(--color-text-muted)]">
          <p>© {new Date().getFullYear()} Souca Thomas</p>
          <p>Romania</p>
        </div>
      </footer>

      {/* Scroll to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className={`fixed bottom-6 right-6 z-40 rounded-full bg-[var(--color-ink)] p-3 text-[var(--color-on-ink)] shadow-lg transition-all duration-300 ease-out ${
          showScrollTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}

/* =========================================
   Navigation
   ========================================= */

function FloatingNav({
  activeSection,
  onNavigate,
}: {
  activeSection: string;
  onNavigate: (href: string) => void;
}) {
  return (
    <nav className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className="flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[color-mix(in_oklab,var(--color-bg)_75%,transparent)] p-1.5 pl-4 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.18)] backdrop-blur-xl">
        <a
          href="/"
          className="mr-1 text-sm font-bold tracking-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          souca.dev
        </a>
        <div className="hidden items-center gap-0.5 sm:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <button
                key={item.label}
                onClick={() => onNavigate(item.href)}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-[var(--color-ink)] text-[var(--color-on-ink)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <ThemeToggleInline />
        <button
          onClick={() => onNavigate("#contact")}
          className="rounded-full bg-[var(--color-ink)] px-4 py-1.5 text-[13px] font-semibold text-[var(--color-on-ink)] transition-opacity duration-200 hover:opacity-90"
        >
          Contact
        </button>
      </div>
    </nav>
  );
}

function ThemeToggleInline() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle color theme"
      className="grid h-8 w-8 place-items-center rounded-full text-[var(--color-text-secondary)] transition-colors duration-200 hover:bg-[var(--color-bg-elevated)] hover:text-[var(--color-text)]"
    >
      {mounted ? (
        isDark ? <Sun className="h-[1.05rem] w-[1.05rem]" /> : <Moon className="h-[1.05rem] w-[1.05rem]" />
      ) : (
        <span className="h-[1.05rem] w-[1.05rem]" />
      )}
    </button>
  );
}

/* =========================================
   Shared bits
   ========================================= */

function SectionHeader({
  label,
  title,
  children,
}: {
  label: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
        {label}
      </p>
      <h2
        className="mt-3 font-bold tracking-[-0.02em]"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2rem, 4.5vw, 3rem)",
          lineHeight: 1.08,
        }}
      >
        {title}
      </h2>
      {children && (
        <p className="mt-4 max-w-lg text-base text-[var(--color-text-secondary)]">{children}</p>
      )}
    </div>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-text-secondary)] underline decoration-[var(--color-border-strong)] underline-offset-4 transition-colors duration-200 hover:text-[var(--color-text)] hover:decoration-[var(--color-text)]"
    >
      {children}
    </a>
  );
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[var(--color-border-strong)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">
      {status}
    </span>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text-muted)]">
      {children}
    </span>
  );
}

function TechMarquee({
  items,
  duration = "48s",
  reverse = false,
}: {
  items: string[];
  duration?: string;
  reverse?: boolean;
}) {
  const group = (dup: boolean) => (
    <div className="marquee-group" data-marquee-dup={dup ? "true" : undefined} aria-hidden={dup || undefined}>
      {items.map((tech, i) => (
        <span
          key={i}
          className="tech-item font-semibold tracking-[-0.01em]"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.35rem, 2.6vw, 2.4rem)" }}
        >
          {tech}
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee">
      <div
        className="marquee-track"
        data-reverse={reverse ? "true" : "false"}
        style={{ ["--marquee-dur" as string]: duration }}
      >
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}

/* =========================================
   Project rows
   ========================================= */

function FeaturedProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article className="group grid gap-6 border-b border-[var(--color-border)] py-10 lg:grid-cols-12 lg:gap-10 lg:py-14">
      {/* Meta column */}
      <div className={`lg:col-span-4 ${flip ? "lg:order-2" : ""}`}>
        <div className="flex items-center gap-3">
          <h3
            className="font-bold tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
          >
            {project.name}
          </h3>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {project.status && <StatusBadge status={project.status} />}
          {project.role && (
            <span className="text-sm font-medium text-[var(--color-text-muted)]">{project.role}</span>
          )}
        </div>
        <div className="mt-5 flex items-center gap-5">
          {project.html_url && (
            <a
              href={project.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors duration-200 hover:text-[var(--color-text)]"
            >
              Source <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {project.homepage && (
            <a
              href={project.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors duration-200 hover:text-[var(--color-text)]"
            >
              Live <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Content column */}
      <div className={`lg:col-span-8 ${flip ? "lg:order-1" : ""}`}>
        <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
          {project.longDescription ?? project.description}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {project.highlights.map((h, i) => (
              <li
                key={i}
                className="flex gap-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]"
              >
                <span className="mt-[0.5rem] block h-1 w-1 flex-shrink-0 rounded-full bg-[var(--color-border-strong)]" />
                {h}
              </li>
            ))}
          </ul>
        )}

        {project.topics.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.topics.map((topic) => (
              <Tag key={topic}>{topic}</Tag>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function CompactProjectRow({ project }: { project: Project }) {
  return (
    <div className="group flex items-start justify-between gap-4 border-b border-[var(--color-border)] py-5">
      <div className="min-w-0">
        <h3 className="text-base font-semibold">{project.name}</h3>
        {project.description && (
          <p className="mt-1 max-w-md text-sm leading-relaxed text-[var(--color-text-muted)]">
            {project.description}
          </p>
        )}
        {project.topics.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.topics.slice(0, 4).map((topic) => (
              <Tag key={topic}>{topic}</Tag>
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-shrink-0 items-center gap-3 pt-1">
        {project.html_url && (
          <a
            href={project.html_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} source`}
            className="text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
        {project.homepage && (
          <a
            href={project.homepage}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} live`}
            className="text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </div>
  );
}

function ExperienceRow({ experience, isLast }: { experience: Experience; isLast: boolean }) {
  return (
    <div
      className="grid gap-3 py-8 md:grid-cols-[150px,1fr] md:gap-6"
      style={{ borderBottom: isLast ? "none" : "1px solid var(--color-border)" }}
    >
      <p className="text-xs font-medium text-[var(--color-text-muted)]">{experience.period}</p>
      <div>
        <div className="flex flex-wrap items-baseline gap-2">
          <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>
            {experience.title}
          </h3>
          <span className="text-sm font-medium text-[var(--color-text-muted)]">
            {experience.company}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {experience.description}
        </p>
        {experience.responsibilities.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {experience.responsibilities.map((r, i) => (
              <li
                key={i}
                className="flex gap-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]"
              >
                <span className="mt-[0.5rem] block h-1 w-1 flex-shrink-0 rounded-full bg-[var(--color-border-strong)]" />
                {r}
              </li>
            ))}
          </ul>
        )}
        {experience.technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {experience.technologies.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


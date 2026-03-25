"use client";

import { useState } from "react";
import FrozenKeyboard from "@/components/FrozenKeyboard";
import SmoothScroll from "@/components/smooth-scroll";
import Reveal from "@/components/Reveal";
import SectionNav from "@/components/SectionNav";
import CopyEmail from "@/components/CopyEmail";
import SeasonPicker from "@/components/SeasonPicker";
import ProjectModal, {
  type ProjectDetail,
} from "@/components/ProjectModal";
import { useLanguage } from "@/components/LanguageProvider";
import { useIsMobile } from "@/lib/useIsMobile";
import { SKILLS_FLAT } from "@/lib/skills";

const EMAIL = "shubhammittal0610@gmail.com";

// Localised content lives in `{ en }` objects inside these arrays so the
// page can be a straightforward array.map() at render time. Tech names stay
// as plain strings (they're brand names, not localised).
type Localised = { en: string };

type Project = ProjectDetail & {
  align: "left" | "right";
  section: "project1" | "project2";
};

const projects: Project[] = [
  {
    num: "01",
    name: {
      en: "LeetCode AI: Socratic Interview Simulator",
    },
    stack: [
      "TypeScript",
      "React",
      "Node.js",
      "MongoDB",
      "Groq",
      "Chrome Extensions (MV3)",
      "GraphQL API",
    ],
    desc: {
      en: "A full-stack Chrome extension (Manifest V3) with a web dashboard featuring an AI-powered DSA interview simulator.",
    },
    details: {
      en: "A full-stack Chrome extension (Manifest V3) with a web dashboard. Features a cookie-bridge auth system for cross-domain session sync, a 60-minute AI interview simulator using the LeetCode GraphQL API with parallelized fetching (40% latency reduction), a sliding-window context manager, hyper-strict JSON parser with recursive fallbacks, and a dynamic recommendation engine that parses submission history to surface weak DSA domains.",
    },
    url: "https://leetcode-ai-extension-gold.vercel.app/",
    github: "https://github.com/shubham-x06/leetcode_ai_extension",
    media: [],
    highlights: ["typescript", "react", "nodedotjs", "mongodb", "googlegemini"],
    align: "left",
    section: "project1",
  },
  {
    num: "02",
    name: {
      en: "AI-Powered Logging Ecosystem",
    },
    stack: [
      "Java",
      "Spring Boot",
      "Docker",
      "Groq",
      "Picocli",
      "NPM Publishing",
      "Distributed Systems",
    ],
    desc: {
      en: "A high-throughput, thread-safe async logging engine featuring a real-time AI debugging pipeline.",
    },
    details: {
      en: "A high-throughput, thread-safe async logging engine using the Producer-Consumer pattern and BlockingQueue for zero-loss log ingestion across distributed microservices. Includes a real-time AI debugging pipeline with Java's WatchService and Groq LLaMA-3 (60% MTTR reduction), a production NPM package (`@shubhammittal/custom-logger-client`), and full Docker + Docker Compose containerization with a centralized Spring Boot dashboard.",
    },
    github: "https://github.com/shubham-x06/custom-logger",
    npm: "https://www.npmjs.com/package/@shubhammittal/custom-logger-client",
    media: [],
    highlights: ["openjdk", "springboot", "docker", "git", "googlegemini"],
    align: "right",
    section: "project2",
  },
];

const experiences: Array<{
  role: Localised;
  company: string;
  period: Localised;
  location: Localised;
  summary: Localised;
  bullets: Localised[];
  stack: string[];
}> = [
  {
    role: { en: "Member, CP Wing" },
    company: "Axios — Technical Club, IIIT Lucknow",
    period: { en: "Oct 2024 — Present" },
    location: { en: "Lucknow, India" },
    summary: {
      en: "Axios is the official technical club of IIIT Lucknow. As part of the CP wing, I drive the problem-solving and algorithmic programming culture on campus.",
    },
    bullets: [
      {
        en: "Conducted hands-on DSA workshops and mentored juniors for global coding contests.",
      },
      {
        en: "Curated problem sets and moderated campus-wide competitive programming contests.",
      },
    ],
    stack: ["C++", "Algorithms", "Data Structures", "Mentoring"],
  },
  {
    role: { en: "Active Member" },
    company: "Seraphim — Social Awareness Club, IIIT Lucknow",
    period: { en: "Oct 2024 — Present" },
    location: { en: "Lucknow, India" },
    summary: {
      en: "Seraphim promotes social responsibility and coordinates awareness and social welfare campaigns on campus and local areas.",
    },
    bullets: [
      {
        en: "Coordinated charity drives and community events for social welfare and basic education.",
      },
      {
        en: "Led health and sustainability awareness initiatives inside the university campus.",
      },
    ],
    stack: ["Leadership", "Community Relations", "Event Coordination"],
  },
];

function pick<T>(loc: { en: T }): T {
  return loc.en;
}

// Hero name split per word so each can rise independently. Whitespace
// preserved as its own span so the line wraps naturally if needed.
function HeroWord({
  text,
  delay,
  className = "",
}: {
  text: string;
  delay: number;
  className?: string;
}) {
  return (
    <span className={`hero-word ${className}`}>
      <span style={{ animationDelay: `${delay}ms` }}>{text}</span>
    </span>
  );
}

export default function Home() {
  const { t } = useLanguage();
  const isMobile = useIsMobile();
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const handleTransmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nameInput = document.getElementById("contact-name") as HTMLInputElement;
    const emailInput = document.getElementById("contact-email") as HTMLInputElement;
    const messageInput = document.getElementById("contact-message") as HTMLTextAreaElement;

    const name = nameInput?.value || "";
    const email = emailInput?.value || "";
    const message = messageInput?.value || "";

    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "ee64b40d-302d-4f12-872c-03bcce4d899e";

    const triggerMailto = () => {
      const subject = encodeURIComponent(`Project Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name/Company: ${name}\nEmail: ${email}\n\nJob Details:\n${message}`
      );
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    };

    if (key) {
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_key: key,
            name,
            email,
            message,
            subject: `New Portfolio Message from ${name}`,
          }),
        });
        const data = await response.json();
        if (data.success) {
          alert("Message transmitted successfully!");
          if (nameInput) nameInput.value = "";
          if (emailInput) emailInput.value = "";
          if (messageInput) messageInput.value = "";
        } else {
          alert("Error transmitting message. Opening your default mail client...");
          triggerMailto();
        }
      } catch {
        alert("Network error. Opening your default mail client...");
        triggerMailto();
      }
    } else {
      triggerMailto();
    }
  };

  return (
    <SmoothScroll>
      <div className="relative">
        {/* Desktop: persistent 3D scene fullscreen behind content. On mobile
            the canvas lives inside the hero instead (see below) so it scrolls
            away and the rest of the page is clean, fast 2D. */}
        {!isMobile && (
          <div className="fixed inset-0 z-0">
            <FrozenKeyboard />
          </div>
        )}

        {/* Header */}
        <header className="fixed top-0 inset-x-0 z-50 px-6 sm:px-10 md:px-14 py-5 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-3 pointer-events-auto">
            <span
              data-cursor="hover"
              className="text-sm font-semibold tracking-tight text-ice-100 whitespace-nowrap"
            >
              Shubham Mittal
            </span>
            {/* Wrapper (not the pill itself) carries the hide: .status-pill
                hard-sets display:inline-flex, which beats Tailwind's .hidden
                due to CSS source order, so hiding must happen on a parent. */}
            <span className="hidden md:inline-flex">
              <span className="status-pill">{t("header.availability")}</span>
            </span>
          </div>
          <div className="flex items-center gap-2 pointer-events-auto">
            <SeasonPicker />
            <span className="hidden md:inline-flex">
            <a
              href="https://github.com/shubham-x06"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="frost-btn !py-1.5 !px-3 !text-xs"
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden>
                <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              <span>GitHub</span>
            </a>
            </span>
          </div>
        </header>

        <SectionNav />

        <main className="relative z-10 pointer-events-none">
          {/* Hero */}
          <section
            data-kb-section="hero"
            className="min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14"
          >
            {/* Mobile-only 3D centerpiece. Lives inside the hero (scrolls away
                with it) and takes pointer events so keycaps are tappable. */}
            {isMobile && (
              <div className="w-full h-[34vh] mt-12 -mb-4 pointer-events-auto">
                <FrozenKeyboard mobile />
              </div>
            )}
            <div className="mt-2 md:mt-20">
              <p
                className="text-[11px] uppercase tracking-[0.3em] text-ice-300 mb-5 fade-in-up"
                style={{ ["--d" as string]: "0ms" }}
              >
                {t("hero.greeting")}
              </p>
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[8.5rem] font-bold tracking-[-0.03em] text-ice-50 leading-[0.92] whitespace-nowrap">
                <HeroWord text="Shubham" delay={120} />
                <br />
                <HeroWord text="Mittal" delay={260} className="text-ice-400" />
              </h1>
              <p
                className="mt-8 text-base sm:text-lg md:text-xl text-ice-200 max-w-xl leading-relaxed fade-in-up"
                style={{ ["--d" as string]: "520ms" }}
              >
                {t("hero.roleLine")}
                <br />
                {t("hero.tagline")}
              </p>

              {/* CTAs */}
              <div
                className="mt-10 flex flex-wrap items-center gap-3 pointer-events-auto fade-in-up"
                style={{ ["--d" as string]: "700ms" }}
              >
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn frost-btn--primary"
                >
                  Download CV
                </a>
                <button
                  type="button"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn"
                  onClick={() =>
                    document
                      .querySelector<HTMLElement>(
                        '[data-kb-section="contact"]'
                      )
                      ?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                >
                  {t("hero.hire")}
                </button>
                {/* Mobile-only full-width break: forces the social icons onto
                    their own row below the two primary buttons. Hidden on md+
                    so desktop keeps everything on a single line. */}
                <div className="basis-full h-0 md:hidden" aria-hidden />
                <a
                  href="https://www.linkedin.com/in/shubham-mittal-6a8431322"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.4 0h4.37v1.92h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V22h-4.56v-6.59c0-1.57-.03-3.6-2.19-3.6-2.19 0-2.53 1.71-2.53 3.48V22H7.62V8z" />
                  </svg>
                </a>
                <a
                  href="https://github.com/shubham-x06"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="GitHub"
                >
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Animated scroll indicator at bottom */}
            <div
              className="mt-10 md:mt-auto flex items-center gap-3 fade-in-up"
              style={{ ["--d" as string]: "900ms" }}
            >
              <span className="scroll-indicator">
                <span>{t("hero.scroll")}</span>
                <span className="scroll-indicator__rail" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.25em] text-ice-400 hidden sm:inline">
                {t("hero.keysHint")}
              </span>
            </div>
          </section>

          {/* Stack — desktop relies on the 200vh scroll + sticky title while
              the keyboard does the talking on hover. On mobile (md:) that
              choreography is gone, so we drop the tall scroll and render a
              real, legible skills grid with the same taglines. */}
          <section
            data-kb-section="stack"
            className="relative md:min-h-[200vh] p-6 sm:p-10 md:p-14"
          >
            <div className="relative md:h-[150vh]">
              <div className="md:sticky md:top-28 text-center">
                <Reveal>
                  <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                    {t("stack.title")}
                  </h2>
                </Reveal>
                <Reveal delay={120}>
                  <p className="mt-3 text-sm sm:text-base text-ice-400">
                    <span className="hidden md:inline">{t("stack.hint")}</span>
                    <span className="md:hidden">{t("stack.hintMobile")}</span>
                  </p>
                </Reveal>
              </div>

              {/* Mobile skills grid (recovers the hover interaction as static
                  content the keyboard can't surface on touch). */}
              {isMobile && (
                <div className="md:hidden mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 pointer-events-auto">
                  {SKILLS_FLAT.map((s) => (
                    <div
                      key={s.slug}
                      className="flex items-start gap-3 rounded-xl bg-ink-1/70 backdrop-blur-sm border border-ink-3 p-4"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        fill={`#${s.hex}`}
                        className="flex-none mt-0.5"
                        aria-hidden
                      >
                        <path d={s.path} />
                      </svg>
                      <div>
                        <p className="text-ice-50 font-medium text-sm">
                          {s.title}
                        </p>
                        <p className="text-ice-400 text-xs mt-0.5 leading-snug">
                          {t(`keyboard.taglines.${s.slug}`)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Experience — title is sticky at top-24 (feels anchored) but sits
              BEHIND the cards (z-0 vs. card wrapper's z-10), so as you scroll
              the card slides over the title. The section has no extra filler
              beyond the cards, so when you scroll past the last card the
              section ends and the title un-pins and exits the viewport at the
              same time — giving the "anchored then both disappear" feel. */}
          <section
            data-kb-section="experience"
            className="relative p-6 sm:p-10 md:p-14 pb-24"
          >
            <div className="sticky top-24 sm:top-28 text-center mb-12 sm:mb-16 z-0">
              <Reveal>
                <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("experience.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-sm sm:text-base text-ice-300">
                  {t("experience.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              {experiences.map((exp, idx) => (
                <Reveal
                  key={`${exp.company}-${idx}`}
                  delay={idx * 120}
                  as="article"
                  className="relative rounded-2xl bg-ink-1/75 backdrop-blur-md border border-ink-3 p-6 sm:p-8 md:p-10 pointer-events-auto shadow-[0_8px_40px_-20px_rgba(0,0,0,0.6)]"
                >
                  <header className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-ice-50 tracking-tight">
                        {pick(exp.role)}
                      </h3>
                      <p className="text-ice-400 font-medium mt-1">
                        {exp.company}
                        <span className="text-ice-500/80 font-normal">
                          {" · "}
                          {pick(exp.location)}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ice-100 px-3 py-1 rounded-full border border-ice-700/70 bg-ink-2/60 whitespace-nowrap">
                      {pick(exp.period)}
                    </span>
                  </header>

                  <p className="text-ice-200 leading-relaxed mb-5">
                    {pick(exp.summary)}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {exp.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-ice-100 leading-relaxed"
                      >
                        <span className="mt-[0.65em] flex-none w-1.5 h-1.5 rounded-full bg-ice-400" />
                        <span>{pick(b)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.stack.map((s) => (
                      <span
                        key={s}
                        data-cursor="hover"
                        className="frost-chip"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Achievements */}
          <section
            data-kb-section="achievements"
            className="relative p-6 sm:p-10 md:p-14 pb-24"
          >
            <div className="sticky top-24 sm:top-28 text-center mb-12 sm:mb-16 z-0">
              <Reveal>
                <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("achievements.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-sm sm:text-base text-ice-300">
                  {t("achievements.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 pointer-events-auto">
              <Reveal
                delay={100}
                className="relative rounded-2xl bg-ink-1/75 backdrop-blur-md border border-ink-3 p-6 flex flex-col justify-between shadow-[0_8px_40px_-20px_rgba(0,0,0,0.6)]"
              >
                <div>
                  <h3 className="text-xl font-bold text-ice-50 tracking-tight mb-2">
                    Codeforces
                  </h3>
                  <p className="text-ice-300 text-sm leading-relaxed">
                    Specialist rank with active participation in algorithms and global contests.
                  </p>
                </div>
                <div className="mt-6 flex flex-col gap-1">
                  <span className="text-3xl font-extrabold text-ice-100 font-mono">1544</span>
                  <span className="text-xs uppercase tracking-wider text-ice-400 font-medium">Max Rating</span>
                  <div className="h-px bg-ice-800/40 my-2" />
                  <span className="text-lg font-bold text-ice-200">1000+ Problems</span>
                  <span className="text-xs uppercase tracking-wider text-ice-400 font-medium">Solved</span>
                </div>
              </Reveal>

              <Reveal
                delay={200}
                className="relative rounded-2xl bg-ink-1/75 backdrop-blur-md border border-ink-3 p-6 flex flex-col justify-between shadow-[0_8px_40px_-20px_rgba(0,0,0,0.6)]"
              >
                <div>
                  <h3 className="text-xl font-bold text-ice-50 tracking-tight mb-2">
                    CodeChef
                  </h3>
                  <p className="text-ice-300 text-sm leading-relaxed">
                    3-Star coder competing regularly in global programming division rounds.
                  </p>
                </div>
                <div className="mt-6 flex flex-col gap-1">
                  <span className="text-3xl font-extrabold text-ice-100 font-mono">1615</span>
                  <span className="text-xs uppercase tracking-wider text-ice-400 font-medium">Max Rating</span>
                  <div className="h-px bg-ice-800/40 my-2" />
                  <span className="text-lg font-bold text-ice-200">Rank 140</span>
                  <span className="text-xs uppercase tracking-wider text-ice-400 font-medium">Starters 170D</span>
                </div>
              </Reveal>

              <Reveal
                delay={300}
                className="relative rounded-2xl bg-ink-1/75 backdrop-blur-md border border-ink-3 p-6 flex flex-col justify-between shadow-[0_8px_40px_-20px_rgba(0,0,0,0.6)]"
              >
                <div>
                  <h3 className="text-xl font-bold text-ice-50 tracking-tight mb-2">
                    Key Milestones
                  </h3>
                  <ul className="space-y-3 mt-4 text-sm text-ice-200">
                    <li className="flex gap-2.5 items-start">
                      <span className="mt-[0.55em] flex-none w-1.5 h-1.5 rounded-full bg-ice-400" />
                      <span><strong>JEE Main:</strong> 99.06 Percentile (Top 1%) of 1.5M+ candidates</span>
                    </li>
                    <li className="flex gap-2.5 items-start">
                      <span className="mt-[0.55em] flex-none w-1.5 h-1.5 rounded-full bg-ice-400" />
                      <span><strong>SpeedForces IIITL:</strong> 2nd place in coding marathon</span>
                    </li>
                    <li className="flex gap-2.5 items-start">
                      <span className="mt-[0.55em] flex-none w-1.5 h-1.5 rounded-full bg-ice-400" />
                      <span><strong>Hackofiesta 6.1 IIITL:</strong> Winner of &apos;Best Idea&apos; award</span>
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Projects */}
          {projects.map((p) => (
            <section
              key={p.num}
              data-kb-section={p.section}
              data-kb-highlights={(p.highlights ?? []).join(",")}
              className="relative py-20 md:min-h-screen flex items-center p-6 sm:p-10 md:p-14 overflow-hidden"
            >
              <span
                aria-hidden
                className={`watermark hidden md:block top-1/2 -translate-y-1/2 ${
                  p.align === "left" ? "right-[-2vw]" : "left-[-2vw]"
                }`}
              >
                {p.num}
              </span>

              <div
                className={
                  p.align === "left"
                    ? "max-w-xl relative"
                    : // Right-aligned cards get extra right padding on md+ so
                      // the action buttons ("Ver más") don't sit under the
                      // fixed SectionNav dots on the right edge. On mobile they
                      // collapse to a normal left-aligned full-width card.
                      "max-w-xl relative md:ml-auto md:text-right md:mr-16 lg:mr-24"
                }
              >
                <Reveal>
                  <p className="font-mono text-sm text-ice-400 mb-3">
                    {p.num} · {t("projects.kicker")}
                  </p>
                </Reveal>
                <Reveal delay={80}>
                  <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ice-50 leading-[1.05] mb-4">
                    {pick(p.name)}
                  </h2>
                </Reveal>
                {p.badge ? (
                  <Reveal delay={140}>
                    <span className="inline-block text-[10px] uppercase tracking-widest text-ice-300 border border-ice-700 rounded-full px-2 py-0.5 mb-4">
                      {pick(p.badge)}
                    </span>
                  </Reveal>
                ) : null}
                <Reveal delay={180}>
                  <p className="text-base sm:text-lg text-ice-200 leading-relaxed mb-6">
                    {pick(p.desc)}
                  </p>
                </Reveal>
                <Reveal delay={260}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex flex-wrap gap-1.5 md:justify-end pointer-events-auto mb-5"
                        : "flex flex-wrap gap-1.5 pointer-events-auto mb-5"
                    }
                  >
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        data-cursor="hover"
                        className="frost-chip"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
                <Reveal delay={320}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex md:justify-end pointer-events-auto"
                        : "flex pointer-events-auto"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(p)}
                      data-cursor="hover"
                      data-magnetic
                      className="frost-btn"
                    >
                      {t("projects.viewMore")}
                      <svg
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden
                      >
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </Reveal>
              </div>
            </section>
          ))}

          {/* Contact — copy pinned to the left so the (large, hero-posed)
              keyboard on the right has room to bob its random keys. */}
          <section
            data-kb-section="contact"
            className="relative py-24 md:min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14 overflow-hidden"
          >
            <div className="max-w-4xl mx-auto w-full relative z-10 pointer-events-auto">
              <Reveal>
                <div className="relative bg-ink-1/80 border border-ink-3 rounded-2xl p-6 sm:p-10 md:p-12 shadow-[12px_12px_0px_rgba(0,0,0,0.5)]">
                  
                  {/* Tilted Yellow Tag */}
                  

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-4">
                    
                    {/* Left Column */}
                    <div className="flex flex-col justify-between">
                      <div>
                        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ice-50 leading-tight mb-4">
                          LET&apos;S TALK CODE.
                        </h2>
                        <p className="text-ice-200 text-sm sm:text-base leading-relaxed mb-8">
                          I am currently available for freelance work and open to full-time opportunities.
                        </p>
                      </div>

                      {/* Detail list */}
                      <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center justify-center w-10 h-10 bg-ink-2 border border-ink-3 rounded-lg text-ice-200">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                              <rect x="3" y="5" width="18" height="14" rx="2" />
                              <path d="M3 7l9 6 9-6" />
                            </svg>
                          </span>
                          <span className="text-ice-50 font-medium text-sm sm:text-base selection:bg-ice-300">
                            {EMAIL}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="flex items-center justify-center w-10 h-10 bg-ink-2 border border-ink-3 rounded-lg text-ice-200">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M12 2a8 8 0 00-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 00-8-8z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>
                          </span>
                          <span className="text-ice-50 font-medium text-sm sm:text-base">
                            Remote / Earth
                          </span>
                        </div>
                      </div>

                      {/* Social Actions (Remove LeetCode) */}
                      <div className="flex flex-wrap gap-2.5">
                        <CopyEmail
                          email={EMAIL}
                          className="frost-btn frost-btn--primary !py-2 !px-4 !text-xs"
                        >
                          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                          </svg>
                          {t("contact.copyEmail")}
                        </CopyEmail>

                        <a
                          href="https://github.com/shubham-x06"
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="hover"
                          className="frost-btn !py-2 !px-4 !text-xs"
                        >
                          GitHub
                        </a>

                        <a
                          href="https://www.linkedin.com/in/shubham-mittal-6a8431322"
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="hover"
                          className="frost-btn !py-2 !px-4 !text-xs"
                        >
                          LinkedIn
                        </a>
                      </div>
                    </div>

                    {/* Right Column (Input fields inside bordered area) */}
                    <form onSubmit={handleTransmit} className="border border-ink-3 rounded-xl p-5 sm:p-6 bg-ink-2/30 flex flex-col gap-4">
                      
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-ice-400 mb-1.5 font-mono">
                          Identity
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="NAME / COMPANY"
                          className="w-full bg-ink-0 border border-ink-3 rounded-lg px-4 py-3 text-sm text-ice-50 placeholder-ice-600 focus:outline-none focus:border-ice-400 transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-ice-400 mb-1.5 font-mono">
                          Coordinates
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="EMAIL ADDRESS"
                          className="w-full bg-ink-0 border border-ink-3 rounded-lg px-4 py-3 text-sm text-ice-50 placeholder-ice-600 focus:outline-none focus:border-ice-400 transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-ice-400 mb-1.5 font-mono">
                          Transmission
                        </label>
                        <textarea
                          id="contact-message"
                          required
                          rows={4}
                          placeholder="JOB DETAILS..."
                          className="w-full bg-ink-0 border border-ink-3 rounded-lg px-4 py-3 text-sm text-ice-50 placeholder-ice-600 focus:outline-none focus:border-ice-400 transition-colors resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        data-cursor="hover"
                        data-magnetic
                        className="w-full mt-2 frost-btn frost-btn--primary !justify-center !py-3 font-bold uppercase tracking-wider text-xs shadow-[0_4px_12px_rgba(31,72,116,0.3)] cursor-pointer"
                      >
                        Transmit Data
                      </button>
                    </form>
                    
                  </div>
                </div>
              </Reveal>
            </div>
            <Reveal delay={320}>
              <p className="mt-14 text-[11px] uppercase tracking-[0.25em] text-ice-400 text-center">
                {t("contact.footer")}
              </p>
            </Reveal>
          </section>
        </main>

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </div>
    </SmoothScroll>
  );
}

// Minimal i18n layer: a single dictionary keyed by dot-path, with each leaf
// carrying the EN copy. Consumers read via `useLanguage().t()`
// which resolves the path for the active language. Keeping it flat and
// co-located (rather than adding a dependency like next-intl) keeps the
// project tiny and makes the strings easy to audit.
export type Lang = "en";

export const LANGUAGES: Lang[] = ["en"];
export const DEFAULT_LANG: Lang = "en";

type Leaf = Record<Lang, string>;
type Node = Leaf | { [key: string]: Node };

function isLeaf(node: Node): node is Leaf {
  return typeof (node as Leaf).en === "string";
}

export const DICT = {
  picker: {
    season: { en: "Season" },
    language: { en: "Language" },
  },
  seasons: {
    spring: { en: "Spring" },
    summer: { en: "Summer" },
    autumn: { en: "Autumn" },
    winter: { en: "Winter" },
  },
  nav: {
    aria: { en: "Sections" },
    home: { en: "Home" },
    stack: { en: "Stack" },
    experience: { en: "Experience" },
    achievements: { en: "Achievements" },
    project: { en: "Project" },
    contact: { en: "Contact" },
  },
  header: {
    availability: {
      en: "Open to opportunities",
    },
  },
  hero: {
    greeting: { en: "Hi, I am" },
    roleLine: {
      en: "Full-Stack Developer & Competitive Programmer.",
    },
    tagline: {
      en: "B.Tech CSB student (9.0 GPA) at IIIT Lucknow, building distributed systems, agentic AI pipelines, and full-stack products.",
    },
    cv: { en: "Download CV" },
    hire: { en: "Contact me" },
    scroll: { en: "Scroll to explore" },
    keysHint: {
      en: "· hover over the keys",
    },
  },
  stack: {
    title: { en: "Tech Stack" },
    hint: {
      en: "(hover over a key)",
    },
    hintMobile: {
      en: "The tools I build with.",
    },
  },
  experience: {
    title: { en: "Experience" },
    subtitle: {
      en: "My professional journey and leadership.",
    },
  },
  achievements: {
    title: { en: "Achievements" },
    subtitle: {
      en: "Competitive programming ratings, hackathons, and open-source milestones.",
    },
  },
  projects: {
    kicker: { en: "project" },
    viewMore: { en: "View more" },
    openSite: { en: "Visit site" },
    viewCode: { en: "View code" },
    close: { en: "Close" },
    stackLabel: { en: "Stack" },
    overview: { en: "Overview" },
  },
  contact: {
    kicker: { en: "contact" },
    title: { en: "Let's talk" },
    body: {
      en: "If what you've seen interests you, the keyboard is ready for the first message.",
    },
    copyEmail: { en: "Copy email" },
    openMail: { en: "Open mailto" },
    github: { en: "GitHub" },
    linkedin: { en: "LinkedIn" },
    emailToast: { en: "Email copied" },
    footer: {
      en: "© 2026 Shubham Mittal. All rights reserved.",
    },
  },
  keyboard: {
    taglines: {
      cplusplus: {
        en: "Pure performance and low-level control.",
      },
      openjdk: {
        en: "Robust, typed, and the backbone of enterprise systems.",
      },
      python: {
        en: "Clean syntax, ideal for backend services, ML, and AI.",
      },
      typescript: {
        en: "JavaScript with types to prevent surprises.",
      },
      go: {
        en: "Fast, concurrent systems programming built for cloud scale.",
      },
      react: {
        en: "Dynamic components and fluid interfaces.",
      },
      nextdotjs: {
        en: "Full-stack React framework for production web apps.",
      },
      nodedotjs: {
        en: "Fast JavaScript on the server environment.",
      },
      fastapi: {
        en: "High-performance async Python APIs with typed validation.",
      },
      springboot: {
        en: "The enterprise standard for Java microservices.",
      },
      postgresql: {
        en: "Reliable relational storage with ACID guarantees.",
      },
      mongodb: {
        en: "Flexible NoSQL document database.",
      },
      docker: {
        en: "Consistent containers from local to production.",
      },
      googlecloud: {
        en: "Scalable cloud infrastructure and services on GCP.",
      },
      googlegemini: {
        en: "Agentic AI reasoning and multimodal LLM workflows.",
      },
    },
  },
} as const satisfies Record<string, Node>;

// Resolve a dotted path in the dictionary for a given language.
export function translate(path: string, lang: Lang): string {
  const parts = path.split(".");
  let ref: Node = DICT as unknown as Node;
  for (const p of parts) {
    if (isLeaf(ref)) return path;
    ref = (ref as { [key: string]: Node })[p];
    if (ref === undefined) return path;
  }
  if (isLeaf(ref)) return ref[lang] ?? path;
  return path;
}

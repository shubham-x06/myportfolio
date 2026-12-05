import {
  siCplusplus,
  siDocker,
  siFastapi,
  siGo,
  siGooglecloud,
  siGooglegemini,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siSpringboot,
  siTypescript,
} from "simple-icons";

export type SkillIcon = {
  title: string;
  slug: string;
  path: string;
  hex: string;
};

// 3×5 grid — consumed by the 3D keyboard (one icon per keycap) and, on mobile,
// by the flat list below for the static skills grid that replaces the
// hover-driven keyboard interaction. Taglines live in the i18n dictionary
// under `keyboard.taglines.<slug>`.
export const SKILLS_GRID: readonly (readonly SkillIcon[])[] = [
  [siCplusplus, siOpenjdk, siPython, siTypescript, siGo],
  [siReact, siNextdotjs, siNodedotjs, siFastapi, siSpringboot],
  [siPostgresql, siMongodb, siDocker, siGooglecloud, siGooglegemini],
] as const;

export const SKILLS_FLAT: readonly SkillIcon[] = SKILLS_GRID.flat();

export type SkillCategory = {
  title: string;
  items: readonly string[];
};

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    title: "Languages",
    items: ["C++", "Java", "Python", "TypeScript", "JavaScript", "Go", "SQL", "Bash"],
  },
  {
    title: "Frameworks & Databases",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "FastAPI",
      "Spring Boot",
      "MongoDB",
      "SQLAlchemy",
      "PostgreSQL",
    ],
  },
  {
    title: "System Design",
    items: [
      "Distributed Systems",
      "Microservices",
      "Scalability & Load Balancing",
      "Caching",
      "Replication & Sharding",
      "Message Queues",
      "Asynchronous Processing",
      "Fault Tolerance",
      "REST/GraphQL APIs",
    ],
  },
  {
    title: "Agentic AI & Developer AI",
    items: [
      "LLM APIs (OpenAI, Gemini, Groq)",
      "Model Context Protocol (MCP)",
      "MCP Servers",
      "AI Coding Agents (Codex, GitHub Copilot)",
      "RAG Fundamentals",
      "scikit-learn",
    ],
  },
  {
    title: "Cloud & Tools",
    items: [
      "Docker",
      "Docker Compose",
      "GCP",
      "Vercel",
      "Render",
      "Git",
      "CI/CD",
      "Chrome Extensions (MV3)",
      "NPM Publishing",
    ],
  },
];

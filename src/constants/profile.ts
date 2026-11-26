import {
  Bot,
  Briefcase,
  Building2,
  Code,
  GraduationCap,
  Layers,
  Mail,
  MonitorSmartphone,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";

import type { IconComponent } from "@/components/icons";

import { SITE } from "./site";

export const HERO = {
  greeting: "Hello, Welcome",
  headline: "I'm Avi Patel",
  intro: (years: number) =>
    `I work as a Frontend Developer. With over ${years} years of experience, my portfolio includes expertise in a frontend technology stack like:`,
  stack: ["ReactJs", "NextJs", "Typescript", "GraphQL"],
  focusNote:
    "Frontend specialist working frontend-heavy full-stack on the CFM App, with Java and GraphQL on the backend. I also build the AI tooling my team ships with, including an MR reviewer used by 20+ engineers.",
} as const;

export const INTRO_PARAGRAPHS: readonly string[] = [
  "I'm **Avi Patel**, a passionate **Frontend** developer. I've been navigating the dynamic landscape of frontend development for the past several years.",
  "Over this period, I've been immersed in the ever-evolving world of frontend technologies, honing my skills in **Javascript**, **ReactJs**, **NextJs**, **Typescript** and **GraphQL** to transform design concepts into interactive and visually stunning websites, where I've not only mastered the fundamentals but also kept pace with the latest trends and technologies.",
  "Apart from the professional side, I learn finance and investment fundamentals. I like to track companies' financial performance and filter out fundamentally strong stocks for investment. I actively invest in equities.",
];

export type GlanceItem = {
  label: string;
  value: string;
  icon: IconComponent;
  href?: string;
};

export const AT_A_GLANCE: readonly GlanceItem[] = [
  { label: "Role", value: SITE.role, icon: Briefcase },
  {
    label: "Company",
    value: SITE.company.name,
    icon: Building2,
    href: SITE.company.url,
  },
  {
    label: "Focus",
    value: "Frontend · React, Next.js, TypeScript, GraphQL",
    icon: Code,
  },
  {
    label: "Expanding into",
    value: "Backend features in Java and GraphQL on the CFM App",
    icon: Server,
  },
  {
    label: "Building",
    value: "AI developer tooling used by 20+ engineers",
    icon: Bot,
  },
  {
    label: "Education",
    value: "B.Tech in ICT · DAIICT (2017–2021)",
    icon: GraduationCap,
  },
  {
    label: "Email",
    value: SITE.email,
    icon: Mail,
    href: `mailto:${SITE.email}`,
  },
];

export type FocusLevel = "experienced" | "growing";

export type FocusArea = {
  id: string;
  title: string;
  icon: IconComponent;
  level: FocusLevel;
  note: (yearsOfExperience: number) => string;
};

export const FOCUS_AREAS: readonly FocusArea[] = [
  {
    id: "frontend",
    title: "Frontend",
    icon: MonitorSmartphone,
    level: "experienced",
    note: (years) => `${years}+ years · primary expertise`,
  },
  {
    id: "ai",
    title: "AI-assisted engineering",
    icon: Bot,
    level: "experienced",
    note: () => "Agent skills · MR reviewer used by 20+ devs",
  },
  {
    id: "backend",
    title: "Backend",
    icon: Server,
    level: "growing",
    note: () => "Java · GraphQL · CFM App features",
  },
];

export type SkillGroup = {
  id: string;
  title: string;
  icon: IconComponent;
  skills: readonly string[];
};

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    icon: Code,
    skills: ["Javascript", "Typescript", "Java", "C++", "HTML", "MJML"],
  },
  {
    id: "technologies",
    title: "Technologies",
    icon: Layers,
    skills: [
      "CSS",
      "ReactJs",
      "NextJs",
      "Typescript",
      "Apollo GraphQL",
      "Webpack",
      "Jest",
      "D3.js",
      "Playwright",
    ],
  },
  {
    id: "ai-tooling",
    title: "AI & Agents",
    icon: Bot,
    skills: [
      "Claude Code",
      "Cursor",
      "Agent skills & subagents",
      "MCP integrations",
    ],
  },
  {
    id: "tools",
    title: "Tools I use frequently",
    icon: Wrench,
    skills: [
      "VS Code",
      "Git",
      "Gitlab",
      "Github",
      "Jira",
      "Jenkins",
      "Docker",
      "Kubernetes",
      "Figma",
      "Storybook",
      "Insomnia",
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Technology",
  field: "Information And Communication Technology",
  institute: "DAIICT",
  instituteFull:
    "Dhirubhai Ambani Institute of Information and Communication Technology",
  url: "https://www.daiict.ac.in/",
  from: "2017",
  to: "2021",
  icon: GraduationCap,
} as const;

export const INTERESTS = {
  title: "Hobbies & Interests",
  icon: Sparkles,
  items: [
    "Competitive Programming",
    "Cricket",
    "Traveling",
    "Investing",
    "Exploring Financial Market",
  ],
} as const;

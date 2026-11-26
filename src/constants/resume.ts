import { Globe, Mail, Phone } from "lucide-react";

import {
  GithubIcon,
  LinkedinIcon,
  type IconComponent,
} from "@/components/icons";

import { EDUCATION } from "./profile";
import { PROFILE_LINKS, SITE, SOCIAL_LINKS } from "./site";

const github = PROFILE_LINKS.find((link) => link.id === "github");
const linkedin = SOCIAL_LINKS.find((link) => link.id === "linkedin");
const stripProtocol = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export type ResumeContact = {
  label: string;
  text: string;
  href: string;
  icon: IconComponent;
};
export type ResumeSkillGroup = { title: string; items: readonly string[] };

export const RESUME = {
  title: `${SITE.role} · ${SITE.company.name}`,
  tagline:
    "Frontend specialist · Frontend-heavy full-stack · AI-native engineering",
  summary: (years: number) =>
    `Lead Product Engineer with ${years}+ years building Sprinklr's products in React, Next.js, TypeScript and GraphQL; promoted from intern to lead. Own a core Customer Feedback Management (CFM) module end to end, now frontend-heavy full-stack with Java and GraphQL backend features. Build the team's AI developer tooling: a multi-agent MR reviewer used by 20+ engineers (review time down 70–80%) and an agent that takes bugs from ticket to deployable MR.`,
  contacts: [
    { label: "Phone", text: "+91 73839 41216", href: "tel:+917383941216", icon: Phone },
    { label: "Email", text: SITE.email, href: `mailto:${SITE.email}`, icon: Mail },
    { label: "Portfolio", text: stripProtocol(SITE.url), href: SITE.url, icon: Globe },
    ...(github
      ? [{ label: "GitHub", text: stripProtocol(github.href), href: github.href, icon: GithubIcon }]
      : []),
    ...(linkedin
      ? [{ label: "LinkedIn", text: stripProtocol(linkedin.href), href: linkedin.href, icon: LinkedinIcon }]
      : []),
  ] satisfies ResumeContact[],
  skills: [
    {
      title: "Frontend",
      items: ["React", "Next.js", "TypeScript", "JavaScript", "Apollo GraphQL", "Storybook", "Playwright", "Jest", "Webpack", "CSS", "D3.js"],
    },
    { title: "Backend", items: ["Java", "GraphQL APIs"] },
    {
      title: "AI & tooling",
      items: ["Claude Code", "Cursor", "Agent skills & subagents", "MCP integrations", "AI-assisted development"],
    },
    {
      title: "Platforms",
      items: ["Git", "GitLab", "GitHub", "Jira", "Jenkins", "Docker", "Kubernetes", "Figma", "Storybook", "Insomnia"],
    },
  ] satisfies ResumeSkillGroup[],
  education: {
    degree: `B.Tech in ${EDUCATION.field}`,
    institute: `${EDUCATION.institute}, Gandhinagar, Gujarat`,
    url: EDUCATION.url,
    years: `${EDUCATION.from} – ${EDUCATION.to}`,
    cgpa: "CGPA 8.63 / 10",
    gradeCardUrl:
      "https://drive.google.com/file/d/1uVHGQVGWazme4i77P-rNxT7yeFqQSqzE/view?usp=sharing",
  },
  achievements: [
    "24th rank, Innovaccer Coding Challenge 2020 (India).",
    "284th and 271st rank, Hack the Interview IV and V (Asia Pacific), in C++.",
  ],
} as const;

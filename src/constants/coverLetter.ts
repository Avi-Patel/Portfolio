import { SITE } from "./site";

export const COVER_LETTER = {
  company: "",
  role: "a senior frontend or full-stack engineering role",
  addressee: "Hiring Manager",
  closing: "Sincerely",
};

const team = COVER_LETTER.company ? `at ${COVER_LETTER.company}` : "on your team";

export const coverLetterParagraphs = (years: number): string[] => [
  `I'm a Lead Product Engineer at ${SITE.company.name}, where I've spent ${years} years building the frontend of customer-facing products in React, Next.js, TypeScript and GraphQL. I'd like to be considered for ${COVER_LETTER.role} ${team}.`,
  "Most of my recent work is on Sprinklr's Customer Feedback Management app. I built it from the ground up as a senior engineer, took it to GA, and now own one of its core modules end to end. This year I started shipping its Java and GraphQL backend features as well, so I can take a feature from design to release without waiting on another team.",
  "The work I'm proudest of is the tooling I built for other engineers. I wrote a multi-agent merge-request reviewer that more than 20 frontend engineers now use; it cut review turnaround by 70 to 80 percent. I also built an agent that takes a bug ticket through reproduction, root cause, a tested fix and an open MR, then follows it until it's ready to merge. Before that I set up Storybook and visual regression testing for the CFM frontend, so every merge request now gets a pixel-level before-and-after of the UI it touches. All of these started as things I made for my own team and spread because they saved people time.",
  `I'd welcome a conversation about how I could do the same ${team}. My portfolio and résumé are at ${SITE.url.replace(/^https?:\/\//, "")}.`,
];

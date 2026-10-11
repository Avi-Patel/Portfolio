import { Mail } from "lucide-react";

import {
  CodechefIcon,
  CodeforcesIcon,
  GithubIcon,
  HackerrankIcon,
  LinkedinIcon,
  XIcon,
  YoutubeIcon,
  type IconComponent,
} from "@/components/icons";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.NEXT_PUBLIC_VERCEL_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
    : "http://localhost:3000");

export const SITE = {
  name: "Avi Patel",
  role: "Lead Product Engineer",
  company: { name: "Sprinklr", url: "https://www.sprinklr.com/" },
  title: "Avi Patel · Lead Product Engineer",
  description:
    "Portfolio of Avi Patel, Lead Product Engineer at Sprinklr. A frontend engineer specialising in React, Next.js, TypeScript and GraphQL, with 5+ years of experience shipping product features end to end.",
  /** Absolute origin used for canonical and Open Graph URLs. Set NEXT_PUBLIC_SITE_URL in production. */
  url: rawSiteUrl.replace(/\/$/, ""),
  email: "patelavi8995@gmail.com",
  /** Start of professional experience, used to compute "X+ years". */
  careerStart: "01 Jan 2021",
  twitterHandle: "@AviPatel7383",
  photo: "/avi-patel.jpg",
  ogImage: "/api/og",
} as const;

export type SocialLink = {
  id: string;
  label: string;
  href: string;
  icon: IconComponent;
  /** Brand colour used on hover. */
  brandColor: string;
  /** Short handle shown on contact cards. */
  handle?: string;
};

/** Primary channels shown in the navbar and footer. */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    href: `mailto:${SITE.email}`,
    icon: Mail,
    brandColor: "#fbbf24",
    handle: SITE.email,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/avipatel11/",
    icon: LinkedinIcon,
    brandColor: "#0A66C2",
    handle: "in/avipatel11",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCF8IPjluRSaPJuJpr91kKZw",
    icon: YoutubeIcon,
    brandColor: "#FF0000",
    handle: "Avi Patel",
  },
  {
    id: "x",
    label: "X (Twitter)",
    href: "https://twitter.com/AviPatel7383",
    icon: XIcon,
    brandColor: "#ffffff",
    handle: "@AviPatel7383",
  },
];

/** Developer profiles shown in the contact section. */
export const PROFILE_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Avi-Patel",
    icon: GithubIcon,
    brandColor: "#ffffff",
    handle: "Avi-Patel",
  },
  {
    id: "codeforces",
    label: "Codeforces",
    href: "https://codeforces.com/profile/Joker_11",
    icon: CodeforcesIcon,
    brandColor: "#1F8ACB",
    handle: "Joker_11",
  },
  {
    id: "codechef",
    label: "CodeChef",
    href: "https://www.codechef.com/users/apatel_123",
    icon: CodechefIcon,
    brandColor: "#D9A066",
    handle: "apatel_123",
  },
  {
    id: "hackerrank",
    label: "HackerRank",
    href: "https://www.hackerrank.com/G_A_L_A_X_Y",
    icon: HackerrankIcon,
    brandColor: "#00EA64",
    handle: "G_A_L_A_X_Y",
  },
];

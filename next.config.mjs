import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    // Keep Turbopack scoped to this repo even if a lockfile exists in a parent directory.
    root: projectRoot,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    // Apply to pages and the API, not to Next's own static assets.
    return [{ source: "/((?!_next/).*)", headers: securityHeaders }];
  },
  async redirects() {
    // Legacy multi-page routes now live as sections on the home page.
    return [
      { source: "/about-me", destination: "/#about", permanent: true },
      { source: "/my-experience", destination: "/#experience", permanent: true },
    ];
  },
};

export default nextConfig;

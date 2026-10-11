import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

import { HERO } from "@/constants/profile";
import { SITE } from "@/constants/site";

export const config = { runtime: "edge" };

/**
 * Open Graph image (1200×630) used when the site is shared on LinkedIn, X, etc.
 * Rendered on demand from the same content as the hero section.
 */
export default function handler(request: NextRequest) {
  const { origin } = new URL(request.url);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          color: "#e6e8ee",
          fontFamily: "sans-serif",
          backgroundColor: "#050814",
          backgroundImage:
            "radial-gradient(circle at 18% 0%, rgba(251,191,36,0.28), transparent 45%), radial-gradient(circle at 95% 100%, rgba(99,102,241,0.25), transparent 45%), linear-gradient(135deg, #050814 0%, #0b1020 60%, #120f24 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            justifyContent: "center",
            padding: "72px 48px 72px 80px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#fbbf24",
              letterSpacing: 8,
              textTransform: "uppercase",
            }}
          >
            {HERO.greeting}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: 84,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.05,
            }}
          >
            {HERO.headline}
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              marginTop: 16,
              fontSize: 36,
              color: "#9aa3b5",
            }}
          >
            <span>{SITE.role}</span>
            <span style={{ color: "#fbbf24" }}>@ {SITE.company.name}</span>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 44 }}>
            {HERO.stack.map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  padding: "10px 22px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.2)",
                  backgroundColor: "rgba(255,255,255,0.04)",
                  fontSize: 22,
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "56px 72px 56px 0",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${origin}${SITE.photo}`}
            alt=""
            width={388}
            height={518}
            style={{
              borderRadius: 32,
              objectFit: "cover",
              border: "2px solid rgba(251,191,36,0.45)",
            }}
          />
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}

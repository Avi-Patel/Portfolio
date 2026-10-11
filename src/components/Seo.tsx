import Head from "next/head";

import { EDUCATION } from "@/constants/profile";
import { PROFILE_LINKS, SITE, SOCIAL_LINKS } from "@/constants/site";

const sameAs = [...SOCIAL_LINKS, ...PROFILE_LINKS]
  .map((link) => link.href)
  .filter((href) => href.startsWith("http"));

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: SITE.role,
  worksFor: {
    "@type": "Organization",
    name: SITE.company.name,
    url: SITE.company.url,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: EDUCATION.instituteFull,
    url: EDUCATION.url,
  },
  url: SITE.url,
  image: `${SITE.url}${SITE.photo}`,
  email: `mailto:${SITE.email}`,
  sameAs,
  knowsAbout: ["JavaScript", "React", "Next.js", "TypeScript", "GraphQL"],
};

/** Document head: title, description, Open Graph / Twitter cards and Person schema. */
export const Seo = ({
  title = SITE.title,
  description = SITE.description,
}: {
  title?: string;
  description?: string;
}) => {
  const ogImage = `${SITE.url}${SITE.ogImage}`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={SITE.name} />
      <meta name="theme-color" content="#050814" />
      <link rel="canonical" href={SITE.url} />
      <link rel="icon" href="/favicon.ico" />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={SITE.url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${SITE.name} — ${SITE.role}`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:creator" content={SITE.twitterHandle} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </Head>
  );
};

export type Project = {
  id: string;
  project: string;
  description?: string[];
};

export type Experience = {
  role: string;
  company: string;
  companyUrl?: string;
  from: string;
  to: string;
  duration?: string;
  majorProjects: Project[];
  others?: string[];
  skills?: string[];
  resumeBullets?: string[];
};

const SPRINKLR = "https://www.sprinklr.com/";
const CORE_STACK = [
  "ReactJs",
  "NextJs",
  "Typescript",
  "Webpack",
  "GraphQL",
  "Jest",
];

export const experiences: Experience[] = [
  {
    role: "Lead Product Engineer",
    company: "Sprinklr",
    companyUrl: SPRINKLR,
    from: "June 2025",
    to: "Present",
    majorProjects: [
      {
        id: "SURVEYS",
        project: "CFM App",
        description: [
          "Own and lead the end-to-end development of a major Customer Feedback Management (CFM) product feature, from system design through to delivery.",
          "Partner closely with product managers and designers to deliver a seamless user experience on a maintainable architecture that stays aligned with roadmap goals.",
          "Work frontend-heavy full-stack: ship backend features in Java and GraphQL alongside the React frontend, most of them delivered with AI assistance.",
        ],
      },
      {
        id: "VRT",
        project: "Storybook & Visual Regression Testing",
        description: [
          "Set up Storybook for the CFM microfrontend and built visual regression testing on top of it: a GitLab CI job screenshots every story with Playwright on each merge request and compares it against approved baselines committed in the repo, so unintended visual changes surface in code review instead of QA.",
          "Made captures pixel-identical across machines with a pinned Docker image, an environment fingerprint that fails fast on drift, a fixed clock, blocked network calls and a settle check before each screenshot, which allows a zero-changed-pixel tolerance.",
          "Chose an open-source stack (Storybook, Playwright, reg-cli) over hosted services, stored baselines as lossless WebP, and added a no-Docker path so any engineer can approve intended changes from CI's own screenshots.",
        ],
      },
      {
        id: "AI_TOOLING",
        project: "AI Developer Tooling",
        description: [
          "Built a multi-agent merge-request review skill: a spec check, two independent bug hunts, a design pass and convention checks run in parallel, a verifier confirms every finding, and comments post straight onto the diff lines. It now reviews MRs for 20+ frontend engineers and has cut review time by 70–80%.",
          "Built an autonomous bug-fixing agent that takes a Jira bug from reproduction and root-cause analysis to a tested fix, an open MR, review follow-ups and a dev deploy, then watches it until it is ready to merge.",
          "Use AI across the whole engineering loop, from shaping the approach and implementation to bug fixing.",
        ],
      },
    ],
    others: [
      "Lead peer code reviews for a group of 3–4 engineers, raising code quality and reducing bugs by 30%.",
      "Mentored and managed a summer intern on an AI Scrum Agent project, overseeing design, implementation and delivery against stakeholder expectations.",
    ],
    skills: [...CORE_STACK, "Java", "Storybook", "Playwright", "Claude Code", "Cursor"],
    resumeBullets: [
      "Own a core Customer Feedback Management (CFM) module end to end, from system design to release.",
      "Full-stack on CFM: ship Java/GraphQL backend features alongside the React/Next.js frontend, mostly AI-assisted.",
      "Built a multi-agent MR review skill (spec, bug, design and convention passes, each finding verified) that comments directly on the diff; used by 20+ frontend engineers, cutting review time 70–80%.",
      "Built an autonomous bug-fixing agent: reproduction and root cause to a tested fix, open MR, review follow-ups and dev deploy, watched until ready to merge.",
      "Set up Storybook and visual regression testing for CFM: Playwright screenshots of every story on each MR, compared against committed baselines inside a pinned Docker image for pixel-identical results.",
      "Lead code reviews for 3–4 engineers (production bugs down 30%); mentored an intern on an AI Scrum Agent.",
    ],
  },
  {
    role: "Senior Product Engineer",
    company: "Sprinklr",
    companyUrl: SPRINKLR,
    from: "June 2024",
    to: "June 2025",
    duration: "1 year",
    majorProjects: [
      {
        id: "SURVEYS",
        project: "CFM App",
        description: [
          "Built the Customer Feedback Management (CFM) app from the ground up and took it to GA release.",
          "Partnered with the Mobile and Backend teams to enable multi-platform survey distribution across In-App, Web and Conversational channels, expanding the product's reach.",
        ],
      },
      {
        id: "CHANNEL_TEMPLATES",
        project: "Channel Templates Migration",
        description: [
          "Migrated channel templates into the monorepo, improving maintainability and increasing team velocity.",
        ],
      },
    ],
    others: [
      "Gained hands-on, foundational experience with Jenkins, Docker and Kubernetes.",
      "Reviewed pull requests and mentored new joiners as they ramped up on the codebase.",
    ],
    skills: CORE_STACK,
    resumeBullets: [
      "Spearheaded the build and GA release of the Customer Feedback Management (CFM) App from the ground up.",
      "Partnered with Mobile and Backend teams on multi-platform survey distribution (in-app, web, conversational).",
      "Migrated channel templates into the monorepo; reviewed pull requests and mentored new joiners.",
    ],
  },
  {
    role: "Product Engineer",
    company: "Sprinklr",
    companyUrl: SPRINKLR,
    from: "June 2021",
    to: "June 2024",
    duration: "3 years",
    majorProjects: [
      {
        id: "CXM",
        project: "CXM-lite App",
        description: [
          "Onboarded onto an in-flight product and became productive quickly by resolving a large number of bugs, building deep familiarity with the codebase and its patterns.",
          "Implemented new features from scratch, strengthening my skills in greenfield development and debugging.",
        ],
      },
      {
        id: "ASSET_MANAGER",
        project: "Assets Manager",
        description: [
          "One of a small group of engineers who built Asset Manager, a Google Drive-like module within the CXM-lite app. Implemented the complete folder experience along with many related capabilities.",
        ],
      },
      {
        id: "SPACEWEB_CHARTS",
        project: "Spaceweb Charts",
        description: [
          "Contributed to Sprinklr's in-house charting library, implementing and revamping features such as Legends, Data Labels, Notes, collision detection, Annotations, slanted axis ticks and keyboard accessibility for screen readers.",
          "Built new chart types including Stacked Area, Trending/Fading Word Cloud, HeatMap, Click HeatMap and Smart Cluster, plus stacked-column support for the Multi-Axes chart, and improved performance on very large datasets.",
          "Proud to have contributed to a library that now powers data visualization across the entire Sprinklr platform.",
        ],
      },
      {
        id: "REPORTING",
        project: "Reporting",
        description: [
          "Delivered a steady stream of new requirements and features for the reporting widgets.",
        ],
      },
      {
        id: "FILTERS",
        project: "Filters",
        description: [
          "Contributed to the shared Filters module, now used across every Sprinklr module that needs a filter bar.",
        ],
      },
      {
        id: "MEDIA_INSIGHTS",
        project: "Media Insights",
        description: [],
      },
    ],
    skills: CORE_STACK,
    resumeBullets: [
      "Core contributor to Spaceweb Charts, Sprinklr's platform-wide charting library: built Stacked Area, HeatMap, Click HeatMap, Smart Cluster and Word Cloud charts; added legends, annotations, data labels and accessibility; improved performance on very large datasets.",
      "Built Asset Manager, a Google Drive-like module of the CXM-lite app, as one of a small core team.",
      "Shipped features across CXM-lite, Reporting widgets and the shared Filters module used platform-wide.",
    ],
  },
  {
    role: "Product Engineering Intern",
    company: "Sprinklr",
    companyUrl: SPRINKLR,
    from: "Jan 2021",
    to: "June 2021",
    duration: "6 months",
    majorProjects: [{ id: "TODO_APP", project: "ToDo App" }],
    resumeBullets: [
      "Trained in frontend fundamentals and onboarded through hands-on project work.",
    ],
  },
  {
    role: "Summer Intern",
    company: "DAIICT",
    companyUrl: "https://www.daiict.ac.in/",
    from: "June 2020",
    to: "Aug 2020",
    duration: "2 months",
    majorProjects: [
      {
        id: "TOUR_ASSISTANT",
        project: "Intelligent Tour Assistant",
        description: [
          "Built Intelligent Tour Assistant, a travel-planning web application, using Python, Django, JavaScript, MongoDB, HTML and CSS.",
        ],
      },
    ],
    resumeBullets: [
      "Built Intelligent Tour Assistant, a travel-planning web app, with Python, Django, JavaScript and MongoDB.",
    ],
  },
];

export const currentRole =
  experiences.find((experience) => experience.to === "Present") ??
  experiences[0];

export const projectCount = new Set(
  experiences.flatMap((experience) =>
    experience.majorProjects.map((project) => project.id)
  )
).size;

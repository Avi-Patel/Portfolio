export type Project = {
  id: string;
  project: string;
  /** Bullet points shown when the project is selected. Projects without any are not clickable. */
  description?: string[];
};

export type Experience = {
  role: string;
  company: string;
  companyUrl?: string;
  from: string;
  /** Use "Present" for the current role. */
  to: string;
  /** Fixed duration label. Omit for the current role; it is computed at build time. */
  duration?: string;
  majorProjects: Project[];
  /** Additional highlights beyond the listed projects. */
  others?: string[];
  skills?: string[];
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

/** Work history, most recent first. */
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
          "Recently started taking on backend tickets for the CFM App alongside frontend ownership, building toward delivering features across the full stack.",
        ],
      },
    ],
    others: [
      "Lead peer code reviews for a group of 3–4 engineers, raising code quality and reducing bugs by 30%.",
      "Mentored and managed a summer intern on an AI Scrum Agent project, overseeing design, implementation and delivery against stakeholder expectations.",
    ],
    skills: CORE_STACK,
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
          "Built the Customer Feedback Management (CFM) app from the ground up.",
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
          "Built new chart types including Stacked Area, Trending/Fading Word Cloud, HeatMap, Click HeatMap and Smart Cluster, plus stacked-column support for the Multi-Axes chart, solving challenging rendering problems along the way.",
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
  },
  {
    role: "Product Engineering Intern",
    company: "Sprinklr",
    companyUrl: SPRINKLR,
    from: "Jan 2021",
    to: "June 2021",
    duration: "6 months",
    majorProjects: [{ id: "TODO_APP", project: "ToDo App" }],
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
  },
];

/** The role currently held (first entry whose `to` is "Present"). */
export const currentRole =
  experiences.find((experience) => experience.to === "Present") ??
  experiences[0];

/** Number of distinct projects across all roles. */
export const projectCount = new Set(
  experiences.flatMap((experience) =>
    experience.majorProjects.map((project) => project.id)
  )
).size;

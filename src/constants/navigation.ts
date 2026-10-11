export type NavLink = { id: string; label: string };

/** Section anchors, in page order. `id` must match the section's DOM id. */
export const NAV_LINKS: readonly NavLink[] = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

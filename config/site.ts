/** Site-wide identity, metadata and section toggles. Page content is in Sanity. */

export const siteConfig = {
  /** Shown in the hero, nav, and <title>. */
  name: "Darnel Castor",

  /** Rotating strings in the hero typewriter effect. */
  roles: [
    "Hi, the name's Darnel Castor",
    "Software Engineer",
    "But Loves Design More",
  ],

  email: "contact@dcastor.dev",
  phone: "",
  location: "Atlanta, GA United States",

  /** Canonical URL. Used for metadata, sitemap, and OG tags. */
  url: "https://www.dcastor.dev",

  /** Resume page linked from the hero. Leave empty to hide the button. */
  resumePath: "/resume",

  meta: {
    title: "Darnel Castor | AI Engineer",
    description:
      "AI Engineer in Atlanta. Projects, experience, skills and certifications.",
    /** Path inside /public — 1200x630 recommended. */
    ogImage: "/og.png",
  },

  /** Feature flags — hide sections you haven't filled in yet. */
  sections: {
    about: true,
    experience: true,
    skills: true,
    certifications: true,
    projects: true,
    contact: true,
  },
} as const;

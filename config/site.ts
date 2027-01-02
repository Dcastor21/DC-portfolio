/** Site-wide identity, metadata and default wording. Page content is in Sanity. */

export const siteConfig = {
  /** Shown in the hero, nav, and <title>. */
  name: "Darnel Castor",

  /** Homepage wording, used for any field left empty in Sanity. */
  homepage: {
    headlineStart: "I build AI that",
    headlinePhrases: ["shows its sources.", "answers in seconds.", "you can try today."],
    intro:
      "I’m an AI engineer in Atlanta. I build retrieval apps that cite what they read, and I evaluate AI-written code at Outlier.",
    closingLine: "Hiring an AI engineer?",
  },

  email: "contact@dcastor.dev",

  /** Canonical URL. Used for metadata, sitemap, and OG tags. */
  url: "https://www.dcastor.dev",

  /** Resume page linked from the header, hero and footer. */
  resumePath: "/resume",

  meta: {
    title: "Darnel Castor | AI Engineer",
    description:
      "AI Engineer in Atlanta. Projects, experience, skills and certifications.",
    /** Path inside /public — 1200x630 recommended. */
    ogImage: "/og.png",
  },
} as const;

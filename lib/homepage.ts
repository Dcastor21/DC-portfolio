import { siteConfig } from "../config/site";
import type { Certification, PageInfo } from "../typings";

export type HomepageText = {
  headlineStart: string;
  headlinePhrases: string[];
  intro: string;
  closingLine: string;
};

const filled = (value?: string | null) => value?.trim() || undefined;

/** Homepage wording from Sanity, using config/site.ts for anything left empty. */
export function homepageText(pageInfo?: PageInfo | null): HomepageText {
  const defaults = siteConfig.homepage;
  const phrases = (pageInfo?.headlinePhrases ?? []).flatMap((phrase) => filled(phrase) ?? []);

  return {
    headlineStart: filled(pageInfo?.headlineStart) ?? defaults.headlineStart,
    headlinePhrases: phrases.length > 0 ? phrases : [...defaults.headlinePhrases],
    intro: filled(pageInfo?.intro) ?? defaults.intro,
    closingLine: filled(pageInfo?.closingLine) ?? defaults.closingLine,
  };
}

/** Certifications that haven't expired. One is still valid on its expiry date. */
export function currentCertifications(
  certifications: Certification[],
  now: Date
): Certification[] {
  const today = now.toISOString().slice(0, 10);
  return certifications.filter(({ dateExpires }) => !dateExpires || dateExpires >= today);
}

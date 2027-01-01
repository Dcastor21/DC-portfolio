import { urlFor } from "../sanity";
import type { Skill, Technology } from "../typings";

const FALLBACK = "/placeholder.svg";

/**
 * Resolves a Sanity image, or a plain URL such as a Credly badge, to a src.
 *
 * `displayWidth` is the largest CSS width the image is shown at. Sanity's CDN
 * resizes to twice that for high-density screens and picks a modern format.
 */
export function imageUrl(source: unknown, displayWidth: number): string {
  if (!source) return FALLBACK;
  if (typeof source === "string") return source;

  try {
    return urlFor(source).width(displayWidth * 2).fit("max").auto("format").url() ?? FALLBACK;
  } catch {
    return FALLBACK;
  }
}

/** Icon for a skill: its devicon if one is set in Sanity, else its image. */
export function techIconUrl(tech: Skill | Technology, displayWidth: number): string {
  return tech.devicon ? `/devicons/${tech.devicon}.svg` : imageUrl(tech.image, displayWidth);
}

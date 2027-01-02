import createImageUrlBuilder from "@sanity/image-url";
import { sanityConfig } from "../config/sanity";
import type { Certification, Image, Skill } from "../typings";

const builder = createImageUrlBuilder(sanityConfig);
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
    return builder.image(source).width(displayWidth * 2).fit("max").auto("format").url() ?? FALLBACK;
  } catch {
    return FALLBACK;
  }
}

/** Logo for a tool: its devicon if one is set in Sanity, else its image. */
export function techIconUrl(skill: Skill, displayWidth: number): string | null {
  if (skill.devicon) return `/devicons/${skill.devicon}.svg`;
  return skill.image ? imageUrl(skill.image, displayWidth) : null;
}

/** A certification's uploaded badge, else its issuer-hosted one. */
export function badgeUrl(cert: Certification, displayWidth: number): string | null {
  const badge = cert.badgeImage ?? cert.badgeImageUrl;
  return badge ? imageUrl(badge, displayWidth) : null;
}

/** Pixel size from a Sanity image reference, so the browser can reserve space. */
export function imageSize(image?: Image): { width: number; height: number } | undefined {
  const match = image?.asset?._ref.match(/-(\d+)x(\d+)-\w+$/);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : undefined;
}

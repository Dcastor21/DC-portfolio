import createImageUrlBuilder from "@sanity/image-url";
import { sanityConfig } from "../config/sanity";
import type { Image } from "../typings";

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

/** Pixel size from a Sanity image reference, so the browser can reserve space. */
export function imageSize(image?: Image): { width: number; height: number } | undefined {
  const match = image?.asset?._ref.match(/-(\d+)x(\d+)-\w+$/);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : undefined;
}

import type { Project, Skill } from "../typings";

/** Fixed category order matching the reference resume's Skills section. */
export const SKILL_CATEGORY_ORDER = [
  "Languages",
  "AI/ML",
  "Cloud & DevOps",
  "Databases",
  "Frontend",
  "Backend",
] as const;

/** Where skills without a category in Sanity go, so none silently vanish. */
const UNCATEGORIZED = "Other";

/**
 * "2025-11-01" -> "Nov 2025"
 *
 * Date-only strings parse as UTC midnight, so they must be formatted in UTC
 * too. In local time, US visitors see the previous day (and the server and
 * browser disagree, which breaks React hydration).
 */
export function formatMonthYear(dateString?: string | null): string {
  if (!dateString) return "";
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Builds "Mar 2025 - Present" / "Sep 2024 - Feb 2025" style ranges. */
export function formatDateRange(
  start?: string | null,
  end?: string | null,
  isOngoing?: boolean
): string {
  const startLabel = formatMonthYear(start);
  const endLabel = isOngoing ? "Present" : formatMonthYear(end);
  if (!startLabel && !endLabel) return "";
  if (!endLabel) return startLabel;
  return `${startLabel} - ${endLabel}`;
}

/** "2028-11-01" -> "Nov 2028", or "N/A" if the credential doesn't expire. */
export function formatExpiry(dateString?: string | null): string {
  return formatMonthYear(dateString) || "N/A";
}

/** Unfinished projects appear on the portfolio, but not on the resume. */
export function resumeProjects(projects: Project[]): Project[] {
  return projects.filter((project) => project.status !== "in-progress");
}

/** Skills in category order, keeping each category's own order. */
export function sortSkillsByCategory(skills: Skill[]): Skill[] {
  const rank = ({ category }: Skill) => {
    const index = SKILL_CATEGORY_ORDER.findIndex((known) => known === category);
    return index === -1 ? SKILL_CATEGORY_ORDER.length : index;
  };
  return [...skills].sort((a, b) => rank(a) - rank(b));
}

export type SkillGroup = { category: string; items: string[] };

/**
 * Groups skill documents by their resume `category`, in the fixed order
 * above. Skills with no category (or an unrecognized one) are listed last
 * under "Other".
 */
export function groupSkillsByCategory(skills: Skill[]): SkillGroup[] {
  const byCategory = new Map<string, string[]>();

  for (const skill of skills) {
    if (!skill.title) continue;
    const category =
      SKILL_CATEGORY_ORDER.find((known) => known === skill.category) ?? UNCATEGORIZED;
    const list = byCategory.get(category) ?? [];
    list.push(skill.title);
    byCategory.set(category, list);
  }

  return [...SKILL_CATEGORY_ORDER, UNCATEGORIZED].flatMap((category) => {
    const items = byCategory.get(category);
    return items ? [{ category, items }] : [];
  });
}
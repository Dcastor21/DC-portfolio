import type { AnswerReplay, Project } from "../typings";

export const SCENES = ["dawn", "morning", "evening", "sunrise", "night"] as const;
export type Scene = (typeof SCENES)[number];

/** The scene picked in Sanity, or one chosen by position so neighbors differ. */
export function projectScene(project: Project, index: number): Scene {
  return SCENES.find((scene) => scene === project.scene) ?? SCENES[index % SCENES.length];
}

/** Path to a project's case study, or null if it hasn't been written yet. */
export function caseStudyPath(project: Project): string | null {
  const slug = project.slug?.current;
  return slug && project.caseStudy?.length ? `/projects/${slug}` : null;
}

/** The answer replay, or null until it has a question and at least two steps. */
export function completeReplay(project: Project): AnswerReplay | null {
  const replay = project.replay;
  const steps = (replay?.steps ?? []).filter((step) => step.name && step.detail);
  return replay?.question && steps.length >= 2 ? { ...replay, steps } : null;
}

/** With an odd number of cards, the first spans the full row. */
export function isWideCard(index: number, total: number): boolean {
  return index === 0 && total % 2 === 1;
}

/** Splits plain text from Sanity into paragraphs at blank lines. */
export function paragraphs(text?: string | null): string[] {
  return (text ?? "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

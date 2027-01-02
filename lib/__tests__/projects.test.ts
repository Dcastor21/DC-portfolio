import { describe, expect, it } from "vitest";
import type { Project } from "../../typings";
import { caseStudyPath, completeReplay, isWideCard, paragraphs, projectScene } from "../projects";

const project = (fields: object) => fields as Project;
const step = { _key: "a", name: "Find", detail: "Finds passages" };

describe("caseStudyPath", () => {
  it("needs both a slug and some content", () => {
    const slug = { current: "copilot" };
    expect(caseStudyPath(project({ slug }))).toBeNull();
    expect(caseStudyPath(project({ caseStudy: [{ heading: "Problem" }] }))).toBeNull();
    expect(caseStudyPath(project({ slug, caseStudy: [{ heading: "Problem" }] }))).toBe(
      "/projects/copilot"
    );
  });
});

describe("completeReplay", () => {
  it("stays hidden until there is a question and two finished steps", () => {
    expect(completeReplay(project({}))).toBeNull();
    expect(completeReplay(project({ replay: { question: "Q", steps: [step, { _key: "b" }] } }))).toBeNull();
    expect(completeReplay(project({ replay: { steps: [step, step] } }))).toBeNull();
    expect(completeReplay(project({ replay: { question: "Q", steps: [step, step] } }))).not.toBeNull();
  });
});

describe("projectScene", () => {
  it("uses the chosen scene, or one by position", () => {
    expect(projectScene(project({ scene: "night" }), 0)).toBe("night");
    expect(projectScene(project({}), 1)).toBe("morning");
    expect(projectScene(project({ scene: "removed" }), 0)).toBe("dawn");
  });
});

describe("isWideCard", () => {
  it("fills every row for any number of cards", () => {
    const wide = (total: number) => Array.from({ length: total }, (_, i) => isWideCard(i, total));
    expect(wide(1)).toEqual([true]);
    expect(wide(2)).toEqual([false, false]);
    expect(wide(3)).toEqual([true, false, false]);
  });
});

describe("paragraphs", () => {
  it("splits at blank lines and ignores extra space", () => {
    expect(paragraphs("One\n\n \n Two\nstill two ")).toEqual(["One", "Two\nstill two"]);
    expect(paragraphs(undefined)).toEqual([]);
  });
});

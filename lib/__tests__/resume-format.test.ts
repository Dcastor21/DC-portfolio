import { describe, expect, it } from "vitest";
import type { Project, Skill } from "../../typings";
import {
  formatDateRange,
  formatExpiry,
  formatMonthYear,
  groupSkillsByCategory,
  resumeProjects,
} from "../resume-format";

const skill = (title: string, category?: string) => ({ title, category }) as Skill;

// The suite runs in US Eastern time (see vitest.config.mts), where these dates
// used to display as the previous month.
describe("formatMonthYear", () => {
  it("keeps the first of the month in its own month", () => {
    expect(new Date("2025-03-01").getDate()).toBe(28); // proves the timezone is set
    expect(formatMonthYear("2025-03-01")).toBe("Mar 2025");
  });

  it("returns an empty string for missing or invalid dates", () => {
    expect(formatMonthYear(undefined)).toBe("");
    expect(formatMonthYear("not a date")).toBe("");
  });
});

describe("formatDateRange", () => {
  it("formats finished and ongoing ranges", () => {
    expect(formatDateRange("2024-09-24", "2025-02-01")).toBe("Sep 2024 - Feb 2025");
    expect(formatDateRange("2025-03-01", null, true)).toBe("Mar 2025 - Present");
  });

  it("handles missing ends", () => {
    expect(formatDateRange("2025-03-01")).toBe("Mar 2025");
    expect(formatDateRange()).toBe("");
  });
});

describe("formatExpiry", () => {
  it("shows N/A when a credential doesn't expire", () => {
    expect(formatExpiry(null)).toBe("N/A");
    expect(formatExpiry("2027-11-30")).toBe("Nov 2027");
  });
});

describe("groupSkillsByCategory", () => {
  it("uses the fixed category order", () => {
    const groups = groupSkillsByCategory([skill("Next.js", "Frontend"), skill("Python", "Languages")]);
    expect(groups.map((g) => g.category)).toEqual(["Languages", "Frontend"]);
  });

  it("lists uncategorized and unknown skills under Other instead of dropping them", () => {
    const groups = groupSkillsByCategory([
      skill("Go"),
      skill("Python", "Languages"),
      skill("Figma", "Design"),
    ]);
    expect(groups).toEqual([
      { category: "Languages", items: ["Python"] },
      { category: "Other", items: ["Go", "Figma"] },
    ]);
  });
});

describe("resumeProjects", () => {
  it("leaves out in-progress projects and keeps ones with no status", () => {
    const projects = [
      { title: "Older project" },
      { title: "Shipped", status: "complete" },
      { title: "Building", status: "in-progress" },
    ] as Project[];
    expect(resumeProjects(projects).map((p) => p.title)).toEqual(["Older project", "Shipped"]);
  });
});

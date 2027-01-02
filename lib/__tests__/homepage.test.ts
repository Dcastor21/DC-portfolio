import { describe, expect, it } from "vitest";
import { siteConfig } from "../../config/site";
import type { Certification, PageInfo } from "../../typings";
import { currentCertifications, homepageText } from "../homepage";

describe("homepageText", () => {
  it("uses the defaults until Sanity has wording", () => {
    expect(homepageText(null)).toEqual(siteConfig.homepage);
    expect(homepageText({ headlinePhrases: ["  "], intro: "" } as PageInfo)).toEqual(
      siteConfig.homepage
    );
  });

  it("replaces only the fields that are filled in", () => {
    const text = homepageText({ headlinePhrases: [" ships. ", ""] } as PageInfo);
    expect(text.headlinePhrases).toEqual(["ships."]);
    expect(text.intro).toBe(siteConfig.homepage.intro);
  });
});

describe("currentCertifications", () => {
  it("drops expired ones, keeping those that expire today or never", () => {
    const certs = [
      { title: "never" },
      { title: "today", dateExpires: "2027-11-12" },
      { title: "yesterday", dateExpires: "2027-11-11" },
    ] as Certification[];
    const kept = currentCertifications(certs, new Date("2027-11-12T18:00:00Z"));
    expect(kept.map((cert) => cert.title)).toEqual(["never", "today"]);
  });
});

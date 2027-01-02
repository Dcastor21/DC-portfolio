import { describe, expect, it } from "vitest";
import type { Certification, Image, Skill } from "../../typings";
import { badgeUrl, imageSize, imageUrl, techIconUrl } from "../image";

const photo = { _type: "image", asset: { _type: "reference", _ref: "image-abc123-4284x5712-jpg" } };

describe("imageUrl", () => {
  it("asks the CDN for twice the display width, not the original", () => {
    const url = new URL(imageUrl(photo, 128));
    expect(url.searchParams.get("w")).toBe("256");
    expect(url.searchParams.get("auto")).toBe("format");
  });

  it("passes plain URLs through and falls back when there is no image", () => {
    expect(imageUrl("https://images.credly.com/a.png", 110)).toBe("https://images.credly.com/a.png");
    expect(imageUrl(undefined, 110)).toBe("/placeholder.svg");
  });
});

describe("imageSize", () => {
  it("reads the original size from the reference", () => {
    expect(imageSize(photo as Image)).toEqual({ width: 4284, height: 5712 });
    expect(imageSize(undefined)).toBeUndefined();
  });
});

describe("techIconUrl", () => {
  it("prefers the devicon, then the uploaded logo, then none", () => {
    expect(techIconUrl({ devicon: "python", image: photo } as unknown as Skill, 64)).toBe(
      "/devicons/python.svg"
    );
    expect(techIconUrl({ image: photo } as unknown as Skill, 64)).toContain("cdn.sanity.io");
    expect(techIconUrl({ title: "Go" } as Skill, 64)).toBeNull();
  });
});

describe("badgeUrl", () => {
  it("uses the uploaded badge, then the issuer's", () => {
    const badgeImageUrl = "https://images.credly.com/a.png";
    expect(badgeUrl({ badgeImage: photo, badgeImageUrl } as unknown as Certification, 140)).toContain(
      "cdn.sanity.io"
    );
    expect(badgeUrl({ badgeImageUrl } as Certification, 140)).toBe(badgeImageUrl);
    expect(badgeUrl({} as Certification, 140)).toBeNull();
  });
});

import { afterEach, describe, expect, it, vi } from "vitest";
import { buildMailto, postMessage } from "../contact";

const message = {
  name: "Sam",
  email: "sam@example.com",
  subject: "R&D role",
  message: "Budget is 50% up & growing?\nLet's talk #soon",
};

describe("buildMailto", () => {
  it("preserves special characters and line breaks", () => {
    const url = new URL(buildMailto("me@example.com", message));
    expect(url.pathname).toBe("me@example.com");
    expect([...url.searchParams.keys()]).toEqual(["subject", "body"]);
    expect(url.searchParams.get("subject")).toBe("R&D role");
    expect(url.searchParams.get("body")).toBe(`${message.message}\n\nSam\nsam@example.com`);
  });
});

describe("postMessage", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("throws when the endpoint rejects the message", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 422 }));
    await expect(postMessage("https://forms.example", message)).rejects.toThrow("422");
  });
});

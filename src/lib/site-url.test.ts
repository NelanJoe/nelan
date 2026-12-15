import { describe, expect, it } from "vitest";

import {
  getAlternateUrls,
  getCanonicalUrl,
  resolveSiteUrl,
} from "./site-url";

describe("resolveSiteUrl", () => {
  it("prefers an explicit site URL and returns its origin", () => {
    expect(
      resolveSiteUrl({
        publicSiteUrl: "https://portfolio.example.com/path",
        netlifyUrl: "https://netlify.example.com",
        nodeEnv: "production",
      }),
    ).toBe("https://portfolio.example.com");
  });

  it("uses the hosting platform URL when no explicit URL is set", () => {
    expect(
      resolveSiteUrl({
        netlifyUrl: "https://portfolio.netlify.app",
        nodeEnv: "production",
      }),
    ).toBe("https://portfolio.netlify.app");
  });

  it("adds HTTPS to Vercel hostnames", () => {
    expect(
      resolveSiteUrl({
        vercelProductionUrl: "portfolio.example.com",
        nodeEnv: "production",
      }),
    ).toBe("https://portfolio.example.com");
  });

  it("uses localhost only during development", () => {
    expect(resolveSiteUrl({ nodeEnv: "development" })).toBe(
      "http://localhost:3000",
    );
  });

  it("fails production builds when no site URL is available", () => {
    expect(() => resolveSiteUrl({ nodeEnv: "production" })).toThrow(
      "Set NEXT_PUBLIC_SITE_URL",
    );
  });

  it("rejects non-HTTP protocols", () => {
    expect(() =>
      resolveSiteUrl({
        publicSiteUrl: "ftp://portfolio.example.com",
        nodeEnv: "production",
      }),
    ).toThrow("The site URL must use HTTP or HTTPS");
  });
});

describe("getCanonicalUrl", () => {
  it("uses the current route without query parameters", () => {
    expect(
      getCanonicalUrl(
        "https://portfolio.example.com",
        "/blog/clean-code-tips?preview=true",
        "en",
        "en",
      ),
    ).toBe("https://portfolio.example.com/blog/clean-code-tips");
  });

  it("prefixes non-default locales", () => {
    expect(
      getCanonicalUrl(
        "https://portfolio.example.com",
        "/blog/clean-code-tips",
        "id",
        "en",
      ),
    ).toBe("https://portfolio.example.com/id/blog/clean-code-tips");
  });
});

describe("getAlternateUrls", () => {
  it("returns default and localized URLs", () => {
    expect(
      getAlternateUrls(
        "https://portfolio.example.com",
        "/id/blog/clean-code-tips",
      ),
    ).toEqual({
      id: "https://portfolio.example.com/id/blog/clean-code-tips",
      en: "https://portfolio.example.com/blog/clean-code-tips",
    });
  });
});

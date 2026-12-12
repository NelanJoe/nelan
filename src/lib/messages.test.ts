import { describe, expect, it } from "vitest";

import { getMessages, parseMessages } from "./messages";

describe("parseMessages", () => {
  it("parses nested translation messages", () => {
    expect(parseMessages("en", '{"Site":{"title":"Nelan"}}')).toEqual({
      Site: {
        title: "Nelan",
      },
    });
  });

  it("reports invalid JSON with its locale", () => {
    expect(() => parseMessages("id", "{")).toThrow(
      'Invalid translation JSON for locale "id"',
    );
  });

  it("rejects values that are not strings or nested message objects", () => {
    expect(() => parseMessages("en", '{"Site":{"title":3}}')).toThrow();
  });
});

describe("getMessages", () => {
  it("loads the requested locale", async () => {
    const messages = await getMessages("en");

    expect(messages.Site).toMatchObject({ title: "Nelan" });
  });

  it("requires a locale", async () => {
    await expect(getMessages(undefined)).rejects.toThrow(
      "Cannot load translation messages without a locale",
    );
  });
});

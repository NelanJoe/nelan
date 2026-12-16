import { readFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";

interface Messages {
  [key: string]: string | Messages;
}

const messageValueSchema: z.ZodType<string | Messages> = z.lazy(() =>
  z.union([z.string(), z.record(z.string(), messageValueSchema)]),
);

const messagesSchema: z.ZodType<Messages> = z.record(
  z.string(),
  messageValueSchema,
);

export function parseMessages(locale: string, contents: string): Messages {
  let parsed: unknown;

  try {
    parsed = JSON.parse(contents);
  } catch (error) {
    throw new Error(`Invalid translation JSON for locale "${locale}"`, {
      cause: error,
    });
  }

  return messagesSchema.parse(parsed);
}

export async function getMessages(
  locale: string | undefined,
): Promise<Messages> {
  if (!locale) {
    throw new Error("Cannot load translation messages without a locale");
  }

  const filePath = path.join(process.cwd(), "src", "i8n", `${locale}.json`);
  const contents = await readFile(filePath, "utf8");

  return parseMessages(locale, contents);
}

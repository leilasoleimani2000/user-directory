import "server-only";
import { z } from "zod";

const serverEnvSchema = z.object({
  MOCK_API_DELAY_MS: z.coerce.number().int().nonnegative().default(400),
});

const parsed = serverEnvSchema.safeParse({
  MOCK_API_DELAY_MS: process.env.MOCK_API_DELAY_MS,
});

if (!parsed.success) {
  throw new Error(
    `Invalid server environment variables:\n${z.prettifyError(parsed.error)}`,
  );
}

export const serverEnv = {
  mockApiDelayMs: parsed.data.MOCK_API_DELAY_MS,
} as const;

import { z } from "zod";

const clientEnvSchema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z.string().min(1).default("/api"),
  NEXT_PUBLIC_PAGE_SIZE: z.coerce.number().int().positive().default(10),
});

const parsed = clientEnvSchema.safeParse({
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  NEXT_PUBLIC_PAGE_SIZE: process.env.NEXT_PUBLIC_PAGE_SIZE,
});

if (!parsed.success) {
  throw new Error(
    `Invalid client environment variables:\n${z.prettifyError(parsed.error)}`,
  );
}

export const clientEnv = {
  apiBaseUrl: parsed.data.NEXT_PUBLIC_API_BASE_URL,
  pageSize: parsed.data.NEXT_PUBLIC_PAGE_SIZE,
} as const;

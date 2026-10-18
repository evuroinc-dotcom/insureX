import "server-only";
import { z } from "zod";

const schema = z.object({
  STRIPE_SECRET_KEY: z.string().startsWith("sk_"),
  STRIPE_WEBHOOK_SECRET: z.string().startsWith("whsec_"),
  GEMINI_API_KEY: z.string().min(1),
});

let cached: z.infer<typeof schema> | null = null;

export function getServerEnv() {
  if (!cached) {
    cached = schema.parse({
      STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
      STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
      GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    });
  }
  return cached;
}

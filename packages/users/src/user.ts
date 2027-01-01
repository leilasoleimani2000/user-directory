import { z } from "zod";

export const userStatusSchema = z.enum(["active", "inactive"]);
export type UserStatus = z.infer<typeof userStatusSchema>;

export const userSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  email: z.email(),
  status: userStatusSchema,
});

export type User = z.infer<typeof userSchema>;

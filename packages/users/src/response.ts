import { z } from "zod";
import { userSchema } from "./user";

export const usersPageSchema = z.object({
  items: z.array(userSchema),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
  total: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
});

export type UsersPage = z.infer<typeof usersPageSchema>;

import { z } from "zod";
import { userStatusSchema } from "./user";

export const userStatusFilterSchema = z.enum([
  "all",
  ...userStatusSchema.options,
]);
export type UserStatusFilter = z.infer<typeof userStatusFilterSchema>;

export const usersQuerySchema = z.object({
  search: z.string().trim().default(""),
  status: userStatusFilterSchema.default("all"),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(10),
});

export type UsersQuery = z.infer<typeof usersQuerySchema>;

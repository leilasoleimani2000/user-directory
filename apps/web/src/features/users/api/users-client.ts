import { createUsersClient } from "@repo/users";
import { clientEnv } from "@/config/env/client";

export const usersClient = createUsersClient({
  baseUrl: clientEnv.apiBaseUrl,
});

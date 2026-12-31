import type { UsersQuery } from "./query";
import { usersPageSchema, type UsersPage } from "./response";

type UsersClientOptions = {
    baseUrl: string;
};

export function createUsersClient({ baseUrl }: UsersClientOptions) {
    return {
        async listUsers(
            query: UsersQuery,
            options?: { signal?: AbortSignal },
        ): Promise<UsersPage> {

            const params = new URLSearchParams({
                search: query.search,
                status: query.status,
                page: String(query.page),
                pageSize: String(query.pageSize),
            });

            const normalizedBaseUrl = baseUrl.replace(/\/+$/, "");
            const res = await fetch(`${normalizedBaseUrl}/users?${params.toString()}`,
                {
                    signal: options?.signal
                })

            if (!res.ok) {
                throw new Error(`Failed to fetch users: ${res.status}`);
            }


            const data: unknown = await res.json();
            
            return usersPageSchema.parse(data);
        },
    };
}
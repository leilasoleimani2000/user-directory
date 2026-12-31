import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { UsersQuery } from "@repo/users";
import { usersClient } from "../api/users-client";


export function useUsersQuery(query: UsersQuery) {
    return useQuery({
        queryKey: ["users", query],
        queryFn: ({ signal }) =>
            usersClient.listUsers(query, { signal }),
        placeholderData: keepPreviousData,
    });
}
import type { NextRequest } from "next/server";
import { z } from "zod";
import {
    usersQuerySchema,
    type UsersPage,
} from "@repo/users";

import { users } from "@/mocks/users";
import { serverEnv } from "@/config/env/server";


export async function GET(request: NextRequest) {

    const queryParams = Object.fromEntries(
        request.nextUrl.searchParams,
    );

    const result = usersQuerySchema.safeParse(queryParams);

    if (!result.success) {
        return Response.json(
            {
                error: z.prettifyError(result.error),
            },
            { status: 400 },
        );
    }

    const { search, status, page, pageSize } = result.data;

    const normalizedSearch = search.trim().toLowerCase();

    // Filter users
    const filteredUsers = users.filter((user) => {
        const matchesSearch =
            user.name.toLowerCase().includes(normalizedSearch) ||
            user.email.toLowerCase().includes(normalizedSearch);

        const matchesStatus =
            status === "all" || user.status === status;

        return matchesSearch && matchesStatus;
    });


    // Pagination
    const total = filteredUsers.length;

    const totalPages = Math.ceil(total / pageSize);

    const startIndex = (page - 1) * pageSize;

    const items = filteredUsers.slice(
        startIndex,
        startIndex + pageSize,
    );

    // Mock API delay
    await new Promise((resolve) =>
        setTimeout(resolve, serverEnv.mockApiDelayMs),
    );

    const body: UsersPage = {
        items,
        page,
        pageSize,
        total,
        totalPages,
    };

    return Response.json(body);
}
"use client";

import { useState } from "react";
import type { UserStatusFilter } from "@repo/users";
import { clientEnv } from "@/config/env/client";

import { SearchInput } from "./search-input";
import { StatusFilter } from "./status-filter";
import { UserList } from "./user-list";
import { Pagination } from "./pagination";
import { useUsersQuery } from "../hooks/use-users-query";


export function UsersView() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<UserStatusFilter>("all");
  const [page, setPage] = useState(1);

  const { data, isPending, isError, error, isFetching } = useUsersQuery({
    search,
    status,
    page,
    pageSize: clientEnv.pageSize,
  });

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleStatusChange(value: UserStatusFilter) {
    setStatus(value);
    setPage(1);
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Users</h1>
        <p className="mt-1 text-sm text-gray-500">
          Browse and search users
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchInput value={search} onChange={handleSearchChange} />

        <StatusFilter value={status} onChange={handleStatusChange} />
      </div>
      {isPending ? <p>Loading users...</p>
        : isError ? <p>Error: {error.message}</p>
          :
          <>
            <p aria-live="polite" className="text-sm text-gray-500">
              {data.total} {data.total === 1 ? "user" : "users"} found

              {isFetching && " (Updating...)"}
            </p>

            {data.items.length > 0 ? (
              <UserList users={data.items} />
            ) : (
              <p className="py-8 text-center text-sm text-gray-500">No users found.</p>
            )}

            {data.totalPages > 0 && (
              <Pagination
                page={data.page}
                totalPages={data.totalPages}
                onPageChange={setPage}
              />
            )}
          </>

      }
    </div>
  );
}
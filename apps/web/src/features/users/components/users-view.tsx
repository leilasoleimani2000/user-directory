"use client";

import { useState } from "react";
import type { User, UserStatusFilter } from "@repo/users";
import { clientEnv } from "@/config/env/client";

import { SearchInput } from "./search-input";
import { StatusFilter } from "./status-filter";
import { UserList } from "./user-list";
import { Pagination } from "./pagination";

type UsersViewProps = {
  users: User[];
};

export function UsersView({ users }: UsersViewProps) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<UserStatusFilter>("all");
  const [page, setPage] = useState(1);

  const pageSize = clientEnv.pageSize;

  const normalizedSearch = search.trim().toLowerCase();

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(normalizedSearch) ||
      user.email.toLowerCase().includes(normalizedSearch);

    const matchesStatus =
      status === "all" || user.status === status;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredUsers.length / pageSize);

  const startIndex = (page - 1) * pageSize;

  const paginatedUsers = filteredUsers.slice(
    startIndex,
    startIndex + pageSize,
  );

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleStatussChange(value: UserStatusFilter) {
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

        <StatusFilter value={status} onChange={handleStatussChange} />
      </div>

      <p aria-live="polite" className="text-sm text-gray-500">
        {filteredUsers.length} {filteredUsers.length === 1 ? "user" : "users"} found
      </p>

      {filteredUsers.length > 0 ? (
        <UserList users={paginatedUsers} />
      ) : (
        <p className="py-8 text-center text-sm text-gray-500">No users found.</p>
      )}

      {totalPages > 0 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
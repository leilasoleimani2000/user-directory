"use client";

import { useState } from "react";
import type { User, UserStatusFilter } from "@repo/users";

import { SearchInput } from "./search-input";
import { StatusFilter } from "./status-filter";
import { UserList } from "./user-list";

type UsersViewProps = {
  users: User[];
};

export function UsersView({ users }: UsersViewProps) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<UserStatusFilter>("all");

  const normalizedSearch = search.trim().toLowerCase();

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(normalizedSearch) ||
      user.email.toLowerCase().includes(normalizedSearch);

    const matchesStatus =
      status === "all" || user.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Users</h1>
        <p className="mt-1 text-sm text-gray-500">
          Browse and search users
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchInput value={search} onChange={setSearch} />

        <StatusFilter value={status} onChange={setStatus} />
      </div>

      <p className="text-sm text-gray-500" aria-live="polite">
        {filteredUsers.length} users found
      </p>

      {filteredUsers.length > 0 ? (
        <UserList users={filteredUsers} />
      ) : (
        <p className="py-8 text-center text-sm text-gray-500">
          No users found.
        </p>
      )}
    </div>
  );
}
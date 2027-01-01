"use client";

import { useState, useRef, useEffect } from "react";
import type { UserStatusFilter } from "@repo/users";

import { clientEnv } from "@/config/env/client";

import { SearchInput } from "./search-input";
import { StatusFilter } from "./status-filter";
import { UserList } from "./user-list";
import { Pagination } from "./pagination";
import { useUsersQuery } from "../hooks/use-users-query";
import { useUsersUrlState } from "../hooks/use-users-url-state";
import { UsersListSkeleton } from "./users-list-skeleton";
import { ErrorState } from "./error-state";
import { EmptyState } from "./empty-state";

const SEARCH_DEBOUNCE_MS = 300;

export function UsersView() {
  const { query, setQuery } = useUsersUrlState();
  const [search, setSearch] = useState(query.search);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    return () => {
      clearTimeout(debounceRef.current);
    };
  }, []);

  const { data, isPending, isError, isFetching, refetch } = useUsersQuery({
    ...query,
    pageSize: clientEnv.pageSize,
  });

  function handleSearchChange(value: string) {
    setSearch(value);

    clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      setQuery({
        search: value,
        page: 1,
      });
    }, SEARCH_DEBOUNCE_MS);
  }

  function handleStatusChange(value: UserStatusFilter) {
    setQuery({
      status: value,
      page: 1,
    });
  }

  function handleClearFilters() {
    clearTimeout(debounceRef.current);

    setSearch("");
    setQuery({
      search: "",
      status: "all",
      page: 1,
    });
  }

  function handlePageChange(nextPage: number) {
    setQuery({
      page: nextPage,
    });
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Users</h1>
        <p className="mt-1 text-sm text-gray-500">Browse and search users</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchInput value={search} onChange={handleSearchChange} />

        <StatusFilter value={query.status} onChange={handleStatusChange} />
      </div>

      {isPending ? (
        <UsersListSkeleton />
      ) : isError ? (
        <ErrorState onRetry={() => void refetch()} />
      ) : (
        <>
          <p aria-live="polite" className="text-sm text-gray-500">
            {data.total} {data.total === 1 ? "user" : "users"} found
            {isFetching && " (Updating...)"}
          </p>

          {data.total === 0 ? (
            <EmptyState onClear={handleClearFilters} />
          ) : data.items.length === 0 ? (
            <div className="py-8 text-center text-sm text-gray-500">
              <p>This page is empty.</p>
              <button
                type="button"
                onClick={() => setQuery({ page: 1 })}
                className="mt-2 text-blue-600 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                Go to first page
              </button>
            </div>
          ) : (
            <UserList users={data.items} />
          )}

          {data.totalPages > 0 && (
            <Pagination
              page={query.page}
              totalPages={data.totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
}

export function UsersListSkeleton() {
  return (
    <div role="status" className="space-y-3">
      <div className="h-5 w-36 animate-pulse rounded bg-gray-200" />
      <span className="sr-only">Loading users...</span>

      {Array.from({ length: 5 }).map((_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4"
        >
          <div className="size-10 shrink-0 animate-pulse rounded-full bg-gray-200" />

          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
            <div className="h-3 w-48 max-w-full animate-pulse rounded bg-gray-200" />
          </div>

          <div className="h-6 w-16 shrink-0 animate-pulse rounded-full bg-gray-200" />
        </div>
      ))}
    </div>
  );
}

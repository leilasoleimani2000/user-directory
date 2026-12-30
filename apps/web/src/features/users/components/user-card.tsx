import type { User } from "@repo/users";

type UserCardProps = {
  user: User;
};

export function UserCard({ user }: UserCardProps) {
  const isActive = user.status === "active";

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4 transition">
      <div className="flex min-w-0 items-center gap-3">
        <div aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 font-semibold text-indigo-600">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold text-gray-900">
            {user.name}
          </h2>
          <p className="truncate text-xs text-gray-600">
            {user.email}
          </p>
        </div>
      </div>

      <span
        className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium capitalize ${
          isActive
            ? "bg-green-50 text-green-700"
            : "bg-gray-100 text-gray-600"
        }`}
      >
        {user.status}
      </span>
    </div>
  );
}
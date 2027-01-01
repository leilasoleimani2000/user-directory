import { userStatusFilterSchema, type UserStatusFilter } from "@repo/users";

type StatusFilterProps = {
  value: UserStatusFilter;
  onChange: (value: UserStatusFilter) => void;
};

export function StatusFilter({ value, onChange }: StatusFilterProps) {
  return (
    <div className="w-full sm:w-40">
      <label htmlFor="user-status" className="sr-only">
        Filter by status
      </label>

      <select
        id="user-status"
        value={value}
        onChange={(e) => onChange(userStatusFilterSchema.parse(e.target.value))}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
      >
        {userStatusFilterSchema.options.map((status) => (
          <option key={status} value={status}>
            {status === "all"
              ? "All statuses"
              : status === "active"
                ? "Active"
                : "Inactive"}
          </option>
        ))}
      </select>
    </div>
  );
}

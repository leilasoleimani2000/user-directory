type EmptyStateProps = {
  onClear: () => void;
};

export function EmptyState({ onClear }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-8 text-center">
      <p className="font-semibold text-gray-800">
        No users found
      </p>

      <p className="text-sm text-gray-500">
        Try a different search or filter.
      </p>

      <button
        type="button"
        onClick={onClear}
        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
      >
        Clear filters
      </button>
    </div>
  );
}

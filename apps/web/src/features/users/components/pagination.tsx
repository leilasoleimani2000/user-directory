type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const buttonClass =
  "rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:bg-transparent";

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const isFirst = page <= 1;
  const isLast = page >= totalPages;

  // aria-disabled instead of disabled, so keyboard focus is not lost
  // when the user reaches the first or last page
  function goToPrevious() {
    if (isFirst) return;
    onPageChange(page - 1);
  }

  function goToNext() {
    if (isLast) return;
    onPageChange(page + 1);
  }

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-4"
    >
      <button
        type="button"
        aria-disabled={isFirst}
        onClick={goToPrevious}
        className={buttonClass}
      >
        Previous
      </button>

      <span className="text-sm text-gray-600">
        Page {page} of {totalPages}
      </span>

      <button
        type="button"
        aria-disabled={isLast}
        onClick={goToNext}
        className={buttonClass}
      >
        Next
      </button>
    </nav>
  );
}

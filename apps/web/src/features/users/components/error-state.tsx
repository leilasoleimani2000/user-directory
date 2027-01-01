type ErrorStateProps = {
    onRetry: () => void;
};

export function ErrorState({ onRetry }: ErrorStateProps) {
    return (
        <div
            role="alert"
            className="flex flex-col items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-6 text-center"
        >
            <p className="font-medium text-red-700">
                Couldn&apos;t load users.
            </p>

            <button
                type="button"
                onClick={onRetry}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
            >
                Try again
            </button>
        </div>
    );
}

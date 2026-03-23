'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center">
        <h2 className="text-2xl font-heading font-bold text-text mb-4">
          Something went wrong
        </h2>
        <p className="text-text-muted mb-6">{error.message || 'An unexpected error occurred'}</p>
        <button
          onClick={reset}
          className="px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors cursor-pointer"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

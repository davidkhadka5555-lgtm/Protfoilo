'use client';

import { useEffect } from 'react';
import { RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="min-h-[80vh] flex flex-col items-center justify-center gap-4 px-4 text-center"
    >
      <h1 className="font-display text-3xl">Something went wrong</h1>
      <p className="max-w-md text-[var(--muted)]">
        An unexpected error occurred. Please try again.
      </p>
      <button type="button" onClick={reset} className="btn btn-primary mt-4">
        <RefreshCw size={16} aria-hidden="true" />
        Try again
      </button>
    </main>
  );
}

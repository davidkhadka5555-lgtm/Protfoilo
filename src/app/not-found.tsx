import Link from 'next/link';
import { Home } from 'lucide-react';
import { BackButton } from '@/components/navigation/BackButton';

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="min-h-[80vh] flex flex-col items-center justify-center gap-4 px-4 text-center"
    >
      <p aria-hidden="true" className="font-display text-8xl leading-none text-[var(--spruce-2)]">
        404
      </p>
      <h1 className="font-display text-3xl">Page not found</h1>
      <p className="max-w-md text-[var(--muted)]">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row">
        <Link href="/" className="btn btn-primary">
          <Home size={16} aria-hidden="true" />
          Go home
        </Link>
        <BackButton />
      </div>
    </main>
  );
}

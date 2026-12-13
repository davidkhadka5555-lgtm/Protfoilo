export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center" role="status">
      <div className="flex flex-col items-center gap-4">
        <div
          aria-hidden="true"
          className="h-10 w-10 rounded-full border-2 border-[var(--line)] border-t-[var(--ink)] animate-spin motion-reduce:animate-none"
        />
        <p className="text-sm text-[var(--muted)]">Loading…</p>
      </div>
    </div>
  );
}

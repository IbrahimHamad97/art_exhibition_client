/**
 * Friendly fallback when the FastAPI gallery catalog cannot be loaded.
 */
export function GalleryError({ message }: { message: string }) {
  return (
    <div className="mt-10 rounded-[1.8rem] bg-mist/70 px-6 py-12 text-center shadow-[3px_4px_0_#e8d4f5]">
      <p className="font-display text-xl font-semibold text-ink-soft">
        Gallery is taking a nap
      </p>
      <p className="mt-2 text-sm text-muted">{message}</p>
      <p className="mt-4 text-sm text-muted">
        Make sure the API is running on{" "}
        <code className="rounded bg-lilac/50 px-1.5 py-0.5">localhost:8000</code>
        .
      </p>
    </div>
  );
}

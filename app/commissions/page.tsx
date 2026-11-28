import { Suspense } from "react";
import { CommissionsPageContent } from "@/components/commissions/CommissionsPageContent";

/**
 * Commissions route — open/closed slots, soft price sheet, and a request form.
 */
export default function CommissionsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
      <header className="max-w-2xl">
        <p className="font-display text-sm font-semibold text-primary">
          Commissions
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-ink-soft sm:text-5xl">
          Let’s draw something cute together
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Request a custom OC piece when slots are open. Keep it chill — share
          the idea, drop some refs, and wait for a reply.
        </p>
      </header>

      <Suspense fallback={<CommissionsFallback />}>
        <CommissionsPageContent />
      </Suspense>
    </div>
  );
}

/**
 * Placeholder shown while commission status streams in from the API.
 */
function CommissionsFallback() {
  return (
    <div className="mt-10 space-y-6">
      <div className="h-28 animate-pulse rounded-[1.8rem] bg-mist/70" />
      <div className="h-48 animate-pulse rounded-[1.8rem] bg-mist/50" />
    </div>
  );
}

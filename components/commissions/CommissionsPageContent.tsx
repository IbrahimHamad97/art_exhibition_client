import { CommissionForm } from "@/components/commissions/CommissionForm";
import { CommissionStatusBanner } from "@/components/commissions/CommissionStatusBanner";
import { CommissionTiers } from "@/components/commissions/CommissionTiers";
import { fetchCommissionStatus } from "@/lib/api/commissions";
import type { CommissionStatus } from "@/lib/commissions/types";

const fallbackStatus: CommissionStatus = {
  isOpen: true,
  slotsTotal: 5,
  slotsTaken: 2,
  note: "Couldn’t reach the API for live slot counts, so this is a local fallback. The form still needs the API to send a request.",
};

/**
 * Loads commission board status and renders the status, tiers, and request form.
 */
export async function CommissionsPageContent() {
  let status = fallbackStatus;

  try {
    status = await fetchCommissionStatus();
  } catch {
    // Keep the friendly fallback so the page still renders if the API is down.
  }

  const slotsLeft = Math.max(0, status.slotsTotal - status.slotsTaken);
  const formDisabled = !status.isOpen || slotsLeft <= 0;

  return (
    <div className="mt-10 space-y-10">
      <CommissionStatusBanner status={status} />
      <CommissionTiers />

      <section className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
        <CommissionForm disabled={formDisabled} />

        <aside className="rounded-[1.8rem] bg-lilac/40 px-6 py-6 shadow-[2px_3px_0_#e8d4f5]">
          <h2 className="font-display text-xl font-semibold text-ink-soft">
            How it works
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted">
            <li>You send a short request with refs and contact info.</li>
            <li>The artist checks fit, timing, and slots.</li>
            <li>If it’s a match, you get a quote before anything is locked.</li>
            <li>Work starts only after you both agree on the plan.</li>
          </ol>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Personal / fan use is the default vibe. Merch or commercial use needs
            to be mentioned up front so the quote can reflect that.
          </p>
        </aside>
      </section>
    </div>
  );
}

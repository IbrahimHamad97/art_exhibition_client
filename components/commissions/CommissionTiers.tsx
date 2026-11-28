import { COMMISSION_TIERS } from "@/lib/commissions/constants";

/**
 * Soft example price sheet for commission types — placeholders until final prices land.
 */
export function CommissionTiers() {
  return (
    <section>
      <h2 className="font-display text-2xl font-semibold text-ink-soft">
        What you can request
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
        Rough starting points in QR. Final quote depends on details, extras, and
        timing — sending a form is a request, not an automatic order.
      </p>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {COMMISSION_TIERS.map((tier) => (
          <li
            key={tier.id}
            className="rounded-[1.6rem] bg-mist/70 px-5 py-4 shadow-[2px_3px_0_#e8d4f5]"
          >
            <h3 className="font-display text-lg font-semibold text-primary">
              {tier.title}
            </h3>
            <p className="mt-1 text-sm font-semibold text-ink-soft">
              {tier.price}
            </p>
            <p className="mt-1 text-sm text-muted">{tier.turnaround}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

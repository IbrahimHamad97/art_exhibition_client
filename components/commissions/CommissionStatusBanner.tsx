import type { CommissionStatus } from "@/lib/commissions/types";

type CommissionStatusBannerProps = {
  status: CommissionStatus;
};

/**
 * Shows whether commissions are open, plus remaining slots and a short note.
 */
export function CommissionStatusBanner({ status }: CommissionStatusBannerProps) {
  const slotsLeft = Math.max(0, status.slotsTotal - status.slotsTaken);

  return (
    <div className="rounded-[1.8rem] bg-gradient-to-br from-lilac/80 via-mist to-butter/50 px-6 py-6 shadow-[3px_4px_0_#e8d4f5] sm:px-8">
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={
            status.isOpen && slotsLeft > 0
              ? "rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-[2px_2px_0_#ff6248]"
              : "rounded-full bg-plum/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white"
          }
        >
          {status.isOpen && slotsLeft > 0 ? "Open" : "Closed"}
        </span>
        <p className="font-display text-lg font-semibold text-ink-soft">
          {status.isOpen && slotsLeft > 0
            ? `${slotsLeft} of ${status.slotsTotal} slots left`
            : "Not taking new requests right now"}
        </p>
      </div>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        {status.note}
      </p>
    </div>
  );
}

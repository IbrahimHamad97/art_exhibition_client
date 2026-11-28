import type { CommissionType } from "@/lib/commissions/types";

/** Friendly labels for commission type options. */
export const COMMISSION_TYPE_LABELS: Record<CommissionType, string> = {
  bust: "Bust / portrait",
  "half-body": "Half-body",
  "full-body": "Full-body",
  chibi: "Chibi / sticker vibe",
  other: "Something else",
};

/** Ordered options for the commission type select. */
export const COMMISSION_TYPE_OPTIONS = Object.keys(
  COMMISSION_TYPE_LABELS,
) as CommissionType[];

/** Soft example tiers — prices are placeholders until the artist locks them. */
export const COMMISSION_TIERS = [
  {
    id: "bust",
    title: "Bust / portrait",
    price: "from 80 QR",
    turnaround: "about 1–2 weeks",
  },
  {
    id: "half-body",
    title: "Half-body",
    price: "from 140 QR",
    turnaround: "about 2–3 weeks",
  },
  {
    id: "full-body",
    title: "Full-body",
    price: "from 200 QR",
    turnaround: "about 3–4 weeks",
  },
  {
    id: "chibi",
    title: "Chibi / sticker vibe",
    price: "from 60 QR",
    turnaround: "about 1 week",
  },
] as const;

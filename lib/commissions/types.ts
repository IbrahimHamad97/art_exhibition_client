/**
 * Commission kinds offered on the request form.
 */
export type CommissionType =
  | "bust"
  | "half-body"
  | "full-body"
  | "chibi"
  | "other";

/**
 * Public commission-board status shown at the top of the page.
 */
export type CommissionStatus = {
  isOpen: boolean;
  slotsTotal: number;
  slotsTaken: number;
  note: string;
};

/**
 * Payload sent when someone requests a commission.
 */
export type CommissionRequestPayload = {
  name: string;
  contact: string;
  commissionType: CommissionType;
  description: string;
  referenceLinks: string;
  deadline: string;
  budgetNote: string;
};

import { getApiBaseUrl } from "@/lib/api/config";
import type {
  CommissionRequestPayload,
  CommissionStatus,
} from "@/lib/commissions/types";

/**
 * Loads open/closed slot status from the FastAPI commissions board.
 */
export async function fetchCommissionStatus(): Promise<CommissionStatus> {
  const response = await fetch(`${getApiBaseUrl()}/commissions/status`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to load commission status (${response.status})`);
  }

  return (await response.json()) as CommissionStatus;
}

/**
 * Submits a commission request to the FastAPI backend.
 */
export async function submitCommissionRequest(
  payload: CommissionRequestPayload,
): Promise<void> {
  const response = await fetch(`${getApiBaseUrl()}/commissions/requests`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(detail || `Failed to send request (${response.status})`);
  }
}

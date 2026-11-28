/**
 * Returns the FastAPI base URL used by server-side gallery fetches.
 */
export function getApiBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_API_URL?.trim();
  return (raw && raw.replace(/\/$/, "")) || "http://localhost:8000";
}

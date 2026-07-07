import { RevenueByYear } from "@/types/revenue";

/**
 * Fetches revenue data from our own Next.js API route (app/api/revenue).
 * Swapping this for a third-party API later only means changing the URL
 * (and possibly the response shape) here — every component downstream
 * just consumes the RevenueByYear shape.
 */
export async function fetchRevenue(): Promise<RevenueByYear> {
  const res = await fetch("/api/revenue", { cache: "no-store" });

  if (!res.ok) {
    throw new Error(`Failed to load revenue data (status ${res.status})`);
  }

  return res.json();
}

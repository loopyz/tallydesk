// Plan rules — the product's server-side decisions live here.

export const TRIAL_DAYS = 14;
export const FREE_SEAT_LIMIT = 3;
export const FREE_INVOICE_LIMIT_PER_MONTH = 5;
export const PRO_SEAT_PRICE_CENTS = 900; // per seat, per month
export const ANNUAL_DISCOUNT_PCT = 20;

export type PlanId = "free" | "pro";

export interface PlanQuote {
  plan: PlanId;
  seats: number;
  monthlyCents: number;
  annualCents: number;
  annualSavingsCents: number;
}

/** Price a team. Free up to the seat limit; Pro is per-seat with an annual discount. */
export function quotePlan(seats: number): PlanQuote {
  const clamped = Math.max(1, Math.min(200, Math.floor(seats)));
  if (clamped <= FREE_SEAT_LIMIT) {
    return { plan: "free", seats: clamped, monthlyCents: 0, annualCents: 0, annualSavingsCents: 0 };
  }
  const monthlyCents = clamped * PRO_SEAT_PRICE_CENTS;
  const annualFull = monthlyCents * 12;
  const annualCents = Math.round((annualFull * (100 - ANNUAL_DISCOUNT_PCT)) / 100);
  return {
    plan: "pro",
    seats: clamped,
    monthlyCents,
    annualCents,
    annualSavingsCents: annualFull - annualCents,
  };
}

/** Whether a free workspace may create another invoice this month. */
export function canCreateInvoice(plan: PlanId, invoicesThisMonth: number): boolean {
  if (plan === "pro") return true;
  return invoicesThisMonth < FREE_INVOICE_LIMIT_PER_MONTH;
}

export function trialEndsAt(from: Date = new Date()): Date {
  return new Date(from.getTime() + TRIAL_DAYS * 24 * 60 * 60 * 1000);
}

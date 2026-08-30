import {
  ANNUAL_DISCOUNT_PCT,
  FREE_INVOICE_LIMIT_PER_MONTH,
  FREE_SEAT_LIMIT,
  PRO_SEAT_PRICE_CENTS,
  TRIAL_DAYS,
} from "@/lib/plans";
import PageView from "@/components/page-view";
import TrackedCta from "@/components/tracked-cta";

export const metadata = { title: "Pricing — TallyDesk" };

export default function Pricing() {
  return (
    <div>
      <PageView event="pricing_view" />
      <h1 className="text-center text-3xl font-bold tracking-tight">
        Simple pricing that scales with the team.
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-center text-slate-600">
        Free for small teams. Pro is priced per seat, and the annual plan takes{" "}
        {ANNUAL_DISCOUNT_PCT}% off.
      </p>

      <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-8">
          <h2 className="font-semibold">Free</h2>
          <p className="mt-1 text-3xl font-bold">$0</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>Up to {FREE_SEAT_LIMIT} seats</li>
            <li>{FREE_INVOICE_LIMIT_PER_MONTH} invoices a month</li>
            <li>Projects and hours, unlimited</li>
          </ul>
          <div className="mt-6">
            <TrackedCta href="/signup" event="signup_started" placement="pricing-free">
              Get started
            </TrackedCta>
          </div>
        </div>
        <div className="rounded-2xl border-2 border-indigo-600 bg-white p-8">
          <h2 className="font-semibold text-indigo-700">Pro</h2>
          <p className="mt-1 text-3xl font-bold">
            ${(PRO_SEAT_PRICE_CENTS / 100).toFixed(0)}
            <span className="text-base font-normal text-slate-500"> /seat/mo</span>
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>Unlimited seats and invoices</li>
            <li>Automatic late fees and reminders</li>
            <li>{TRIAL_DAYS}-day free trial, no card up front</li>
          </ul>
          <div className="mt-6">
            <TrackedCta href="/signup" event="signup_started" placement="pricing-pro">
              Start {TRIAL_DAYS}-day trial
            </TrackedCta>
          </div>
        </div>
      </div>
    </div>
  );
}

import { DEMO_INVOICES, LATE_FEE_PCT, NET_DAYS, outstandingCents, viewInvoice } from "@/lib/invoices";
import { FREE_INVOICE_LIMIT_PER_MONTH } from "@/lib/plans";
import PageView from "@/components/page-view";
import NewInvoice from "@/components/new-invoice";

export const metadata = { title: "Dashboard — TallyDesk" };

function money(cents: number): string {
  return `$${(cents / 100).toLocaleString(undefined, { minimumFractionDigits: 2 })}`;
}

export default function Dashboard() {
  const rows = DEMO_INVOICES.map((inv) => viewInvoice(inv));
  return (
    <div>
      <PageView event="dashboard_view" />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Studio Pilcrow</h1>
          <p className="text-sm text-slate-500">
            Net-{NET_DAYS} terms · {LATE_FEE_PCT}% late fee · free plan:{" "}
            {FREE_INVOICE_LIMIT_PER_MONTH} invoices/month
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-right">
          <p className="text-xs uppercase tracking-wide text-slate-500">Outstanding</p>
          <p className="text-xl font-bold">{money(outstandingCents(DEMO_INVOICES))}</p>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Invoice</th>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Due</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((inv) => (
              <tr key={inv.id} className="border-b border-slate-100 last:border-0">
                <td className="px-4 py-3 font-mono text-xs">{inv.id}</td>
                <td className="px-4 py-3">
                  {inv.client}
                  <span className="block text-xs text-slate-500">{inv.memo}</span>
                </td>
                <td className="px-4 py-3">{inv.dueAt}</td>
                <td className="px-4 py-3 text-right">
                  {money(inv.amountCents)}
                  {inv.lateFeeCents > 0 ? (
                    <span className="block text-xs text-red-600">
                      +{money(inv.lateFeeCents)} late fee
                    </span>
                  ) : null}
                </td>
                <td className="px-4 py-3 text-right">
                  {inv.paid ? (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">Paid</span>
                  ) : inv.overdue ? (
                    <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">Overdue</span>
                  ) : (
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">Sent</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <NewInvoice />
    </div>
  );
}

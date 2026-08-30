// Invoice rules and the demo workspace's data.

export const NET_DAYS = 30;
export const LATE_FEE_PCT = 2.5; // applied once, after the net period lapses

export interface Invoice {
  id: string;
  client: string;
  memo: string;
  amountCents: number;
  issuedAt: string; // ISO date
  paid: boolean;
}

export interface InvoiceView extends Invoice {
  dueAt: string;
  overdue: boolean;
  lateFeeCents: number;
  totalDueCents: number;
}

const DAY = 24 * 60 * 60 * 1000;

function iso(daysAgo: number): string {
  return new Date(Date.now() - daysAgo * DAY).toISOString().slice(0, 10);
}

export const DEMO_INVOICES: Invoice[] = [
  { id: "INV-1041", client: "Harbor & Co.", memo: "Brand refresh — phase 2", amountCents: 480000, issuedAt: iso(44), paid: false },
  { id: "INV-1040", client: "Northbeam Legal", memo: "Retainer — August", amountCents: 250000, issuedAt: iso(21), paid: false },
  { id: "INV-1039", client: "Pilcrow Press", memo: "Site build, final 50%", amountCents: 610000, issuedAt: iso(12), paid: true },
  { id: "INV-1038", client: "Harbor & Co.", memo: "Brand refresh — phase 1", amountCents: 480000, issuedAt: iso(61), paid: true },
];

/** Compute due date, overdue state and the late fee the workspace charges. */
export function viewInvoice(inv: Invoice, now: Date = new Date()): InvoiceView {
  const due = new Date(new Date(inv.issuedAt).getTime() + NET_DAYS * DAY);
  const overdue = !inv.paid && now.getTime() > due.getTime();
  const lateFeeCents = overdue ? Math.round((inv.amountCents * LATE_FEE_PCT) / 100) : 0;
  return {
    ...inv,
    dueAt: due.toISOString().slice(0, 10),
    overdue,
    lateFeeCents,
    totalDueCents: inv.paid ? 0 : inv.amountCents + lateFeeCents,
  };
}

export function outstandingCents(invoices: Invoice[]): number {
  return invoices.reduce((sum, inv) => sum + viewInvoice(inv).totalDueCents, 0);
}

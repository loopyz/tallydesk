import { NextRequest, NextResponse } from "next/server";
import { canCreateInvoice, FREE_INVOICE_LIMIT_PER_MONTH } from "@/lib/plans";
import { trevoServer } from "@/lib/trevo-server";

const COUNT_COOKIE = "td_invoices_month";

// Creates an invoice, enforcing the free plan's monthly limit server-side.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const client = typeof body?.client === "string" ? body.client.trim() : "";
  const amountCents = Number.isFinite(body?.amountCents) ? Math.floor(body.amountCents) : 0;

  if (client.length === 0 || amountCents <= 0) {
    return NextResponse.json(
      { error: "A client name and a positive amount are required." },
      { status: 400 },
    );
  }

  const createdThisMonth = Number(req.cookies.get(COUNT_COOKIE)?.value ?? "0") || 0;
  if (!canCreateInvoice("free", createdThisMonth)) {
    // The upgrade gate — the decision the free plan runs into.
    return NextResponse.json(
      {
        error: `The free plan includes ${FREE_INVOICE_LIMIT_PER_MONTH} invoices a month. Upgrade to Pro for unlimited invoicing.`,
        code: "INVOICE_LIMIT_REACHED",
      },
      { status: 402 },
    );
  }

  const invoiceId = `INV-${Date.now().toString(36).toUpperCase()}`;

  const trevo = trevoServer();
  const anonymousId = req.cookies.get("trevo_id")?.value;
  if (trevo && anonymousId) {
    trevo.track(
      "invoice_created",
      { anonymousId },
      { invoiceId, value: amountCents / 100, nthThisMonth: createdThisMonth + 1 },
      { insertId: invoiceId },
    );
    // Activation: the workspace's first invoice, not just another one.
    if (createdThisMonth === 0) {
      trevo.track(
        "first_invoice_created",
        { anonymousId },
        { invoiceId, value: amountCents / 100 },
        { insertId: `${invoiceId}-first` },
      );
    }
    await trevo.flush().catch(() => {});
  }

  const res = NextResponse.json({ invoiceId, createdThisMonth: createdThisMonth + 1 });
  res.cookies.set(COUNT_COOKIE, String(createdThisMonth + 1), { path: "/", sameSite: "lax" });
  return res;
}

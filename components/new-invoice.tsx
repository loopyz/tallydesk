"use client";

import { useState } from "react";
import { useTrevo } from "@trevosdk/react";

export default function NewInvoice() {
  const trevo = useTrevo();
  const [state, setState] = useState<"idle" | "saving">("idle");
  const [notice, setNotice] = useState<string | null>(null);
  const [gated, setGated] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setState("saving");
    setNotice(null);
    setGated(false);
    const res = await fetch("/api/invoices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client: data.get("client"),
        amountCents: Math.round(Number(data.get("amount") || 0) * 100),
      }),
    });
    const body = await res.json().catch(() => ({}));
    setState("idle");
    if (res.status === 402) {
      setGated(true);
      setNotice(body.error);
      trevo?.track("invoice_limit_hit");
      trevo?.track("upgrade_gate_viewed");
      return;
    }
    if (!res.ok) {
      setNotice(body.error ?? "Something went wrong.");
      return;
    }
    form.reset();
    setNotice(`Invoice ${body.invoiceId} drafted — ${body.createdThisMonth} this month.`);
  }

  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="font-semibold">Draft a new invoice</h2>
      <form onSubmit={submit} className="mt-4 flex flex-wrap items-end gap-3">
        <label className="grow basis-48">
          <span className="text-sm font-medium">Client</span>
          <input
            name="client"
            required
            placeholder="Harbor & Co."
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
          />
        </label>
        <label className="basis-36">
          <span className="text-sm font-medium">Amount ($)</span>
          <input
            name="amount"
            type="number"
            min="1"
            step="0.01"
            required
            placeholder="1200"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
          />
        </label>
        <button
          disabled={state === "saving"}
          className="rounded-full bg-indigo-600 px-6 py-2.5 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {state === "saving" ? "Drafting…" : "Draft invoice"}
        </button>
      </form>
      {notice ? (
        <p className={`mt-3 text-sm ${gated ? "text-amber-700" : "text-slate-600"}`}>
          {notice}{" "}
          {gated ? (
            <a href="/pricing" className="font-medium text-indigo-600 underline">
              See Pro pricing
            </a>
          ) : null}
        </p>
      ) : null}
    </div>
  );
}

"use client";

import { useState } from "react";
import { useTrevo } from "@trevosdk/react";

export default function SignupForm() {
  const trevo = useTrevo();
  const [state, setState] = useState<"idle" | "saving" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [trialEndsAt, setTrialEndsAt] = useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    trevo?.track("signup_started", { placement: "signup-form" });
    setState("saving");
    setError(null);
    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: data.get("email"), company: data.get("company") }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(body.error ?? "Something went wrong. Try again.");
      setState("idle");
      return;
    }
    trevo?.track("signup_completed", { workspaceId: body.workspaceId });
    setTrialEndsAt(body.trialEndsAt);
    setState("done");
  }

  if (state === "done") {
    return (
      <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <h2 className="font-semibold text-emerald-800">Workspace created.</h2>
        <p className="mt-1 text-sm text-emerald-700">
          Your Pro trial runs until {trialEndsAt ? new Date(trialEndsAt).toLocaleDateString() : "—"}.
          Head to the demo dashboard and send your first invoice.
        </p>
        <a
          href="/app"
          onClick={() =>
            trevo?.track("dashboard_opened", {
              experiment: "ask-for-work-email-first-and-reveal-the-company-field-before-submit",
            })
          }
          className="mt-4 inline-block rounded-full bg-emerald-700 px-5 py-2 text-sm font-medium text-white"
        >
          Open the dashboard
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Company</span>
        <input
          name="company"
          required
          placeholder="Studio Pilcrow"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Work email</span>
        <input
          name="email"
          type="email"
          required
          placeholder="you@studio.com"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
        />
      </label>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <button
        disabled={state === "saving"}
        className="w-full rounded-full bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
      >
        {state === "saving" ? "Creating workspace…" : "Create my workspace"}
      </button>
    </form>
  );
}

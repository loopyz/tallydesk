"use client";

import { useState } from "react";
import { defineExperiment, useExperiment, useTrevo } from "@trevosdk/react";
import SignupForm from "@/components/signup-form";

const SIGNUP_DISCLOSURE = defineExperiment(
  "ask-for-work-email-first-and-reveal-the-company-field-before-submit",
  ["control", "variant"],
);

// Resolves the arm where the signup surface renders, so exposure is recorded for
// everyone who reaches the page rather than only for those who submit.
export function SignupExperiment() {
  const variant = useExperiment(SIGNUP_DISCLOSURE);

  if (variant === "control") {
    return (
      <>
        <p className="mt-2 text-slate-600">
          Two fields, no card. Your workspace is ready in seconds.
        </p>
        <SignupForm />
      </>
    );
  }

  return (
    <>
      <p className="mt-2 text-slate-600">
        Start with your work email. No card. Your workspace is ready in seconds.
      </p>
      <SignupFormProgressive />
    </>
  );
}

export default function SignupFormProgressive() {
  const trevo = useTrevo();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "saving" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [trialEndsAt, setTrialEndsAt] = useState<string | null>(null);

  // Step 1 submits through native validation, so the company field is only
  // revealed once the browser accepts the work email.
  function revealCompany(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    trevo?.track("signup_started", { placement: "signup-form-progressive" });
    setStep(2);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setState("saving");
    setError(null);
    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, company: data.get("company") }),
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

  if (step === 1) {
    return (
      <form onSubmit={revealCompany} className="mt-8 space-y-4">
        <p className="text-sm text-slate-500">Step 1 of 2</p>
        <label className="block">
          <span className="text-sm font-medium">Work email</span>
          <input
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@studio.com"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
          />
        </label>
        <button className="w-full rounded-full bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700">
          Continue
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">Step 2 of 2</p>
        <button
          type="button"
          onClick={() => setStep(1)}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          Back
        </button>
      </div>
      <label className="block">
        <span className="text-sm font-medium">Company</span>
        <input
          name="company"
          required
          placeholder="Studio Pilcrow"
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

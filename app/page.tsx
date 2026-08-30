import Link from "next/link";
import TrackedCta from "@/components/tracked-cta";
import PageView from "@/components/page-view";

export default function Home() {
  return (
    <div>
      <PageView event="landing_view" />
      <section className="py-12 text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-indigo-600">
          Invoices · Projects · Hours
        </p>
        <h1 className="mx-auto max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
          The tidy little ledger your studio actually keeps up to date.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-slate-600">
          TallyDesk tracks the work, sends the invoice, and chases the late ones —
          so three-person teams bill like ten-person teams.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <TrackedCta href="/signup" event="signup_started" placement="hero">
            Start your 14-day trial
          </TrackedCta>
          <Link
            href="/app"
            className="rounded-full border border-slate-300 px-6 py-3 font-medium text-slate-700 hover:border-slate-400"
          >
            Poke the live demo
          </Link>
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Free forever for teams of three. No card up front.
        </p>
      </section>

      <section className="grid gap-6 py-12 sm:grid-cols-3">
        {[
          ["Invoices that chase themselves", "Net-30 terms, automatic late fees, and a reminder cadence you set once."],
          ["Projects without the ceremony", "A flat list of what you owe people and what people owe you. That's it."],
          ["Hours where the money is", "Log time against a project and the invoice drafts itself at month end."],
        ].map(([title, body]) => (
          <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl bg-indigo-600 px-8 py-10 text-center text-white">
        <h2 className="text-2xl font-semibold">Billing night is cancelled.</h2>
        <p className="mx-auto mt-2 max-w-md text-indigo-100">
          Set up your workspace in two minutes. Your first invoice can go out tonight.
        </p>
        <div className="mt-6 flex justify-center">
          <TrackedCta href="/signup" event="signup_started" placement="footer" variant="light">
            Start free trial
          </TrackedCta>
        </div>
      </section>
    </div>
  );
}

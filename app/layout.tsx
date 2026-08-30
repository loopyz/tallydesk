import type { Metadata } from "next";
import Link from "next/link";
import { getTrevoBootstrap } from "@trevosdk/nextjs";
import { TrevoProvider } from "@trevosdk/react";
import "./globals.css";

export const metadata: Metadata = {
  title: "TallyDesk — invoices and projects for small teams",
  description:
    "TallyDesk keeps your invoices, projects and hours in one tidy ledger. Free for teams of three; a 14-day Pro trial for everyone else.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const bootstrap = await getTrevoBootstrap();

  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-slate-900 min-h-screen flex flex-col">
        <TrevoProvider
          apiKey={process.env.NEXT_PUBLIC_TREVO_API_KEY}
          bootstrap={bootstrap}
        >
          <header className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex h-14 w-full max-w-5xl items-center gap-6 px-4">
              <Link href="/" className="font-semibold tracking-tight text-slate-900">
                Tally<span className="text-indigo-600">Desk</span>
              </Link>
              <nav className="flex gap-5 text-sm text-slate-600">
                <Link href="/pricing" className="hover:text-slate-900">Pricing</Link>
                <Link href="/app" className="hover:text-slate-900">Live demo</Link>
              </nav>
              <Link
                href="/signup"
                className="ml-auto rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Start free trial
              </Link>
            </div>
          </header>
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">{children}</main>
          <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
            TallyDesk — a demo product. Invoices shown are fictional.
          </footer>
        </TrevoProvider>
      </body>
    </html>
  );
}

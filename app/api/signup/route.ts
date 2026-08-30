import { NextRequest, NextResponse } from "next/server";
import { TRIAL_DAYS, trialEndsAt } from "@/lib/plans";
import { trevoServer } from "@/lib/trevo-server";

// Starts a trial workspace. Demo app: the "account" is a cookie.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const company = typeof body?.company === "string" ? body.company.trim() : "";

  if (!email.includes("@") || company.length === 0) {
    return NextResponse.json(
      { error: "A company name and a valid work email are required." },
      { status: 400 },
    );
  }

  const workspaceId = `TD-${Date.now().toString(36).toUpperCase()}`;
  const endsAt = trialEndsAt();

  // Authoritative conversion record, idempotent via insertId.
  const trevo = trevoServer();
  const anonymousId = req.cookies.get("trevo_id")?.value;
  if (trevo && anonymousId) {
    trevo.track(
      "trial_started",
      { anonymousId },
      { workspaceId, trialDays: TRIAL_DAYS },
      { insertId: workspaceId },
    );
    await trevo.flush().catch(() => {});
  }

  const res = NextResponse.json({
    workspaceId,
    trialDays: TRIAL_DAYS,
    trialEndsAt: endsAt.toISOString(),
  });
  res.cookies.set("td_workspace", workspaceId, { path: "/", sameSite: "lax" });
  return res;
}

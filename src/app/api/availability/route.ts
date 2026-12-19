import { NextResponse } from "next/server";
import { services } from "@/content/services";
import { bookingConfig, checkDate, computeSlots, estimateDuration } from "@/lib/booking";

/** GET /api/availability?date=YYYY-MM-DD&services=a,b */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const date = params.get("date") ?? "";
  const problem = checkDate(date);
  if (problem) return NextResponse.json({ error: problem }, { status: 400 });
  const valid = new Set(services.map((s) => s.slug));
  const chosen = (params.get("services") ?? "").split(",").filter((s) => valid.has(s));
  return NextResponse.json({
    mode: bookingConfig.mode,
    slotsEnabled: bookingConfig.slotsEnabled,
    slots: computeSlots(date, estimateDuration(chosen)),
  });
}

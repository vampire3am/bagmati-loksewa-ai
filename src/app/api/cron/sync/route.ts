import { NextResponse } from "next/server";
import { syncOfficialBagmatiNotices } from "@/lib/sync/current-affairs";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const authHeader = request.headers.get("authorization");
  if (secret && authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized cron trigger" }, { status: 401 });
  }
  const result = await syncOfficialBagmatiNotices();
  return NextResponse.json({ ok: true, result });
}

import { NextResponse } from "next/server";
import { DUMMY_AUDIT_LOGS, getDummyStats } from "@/lib/audit-trail-dummy";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const stats = getDummyStats(DUMMY_AUDIT_LOGS);
    return NextResponse.json({
      success: true,
      data: stats,
    });
  } catch (e) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch audit stats", error: String(e) },
      { status: 500 }
    );
  }
}

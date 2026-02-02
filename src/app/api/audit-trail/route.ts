import { NextRequest, NextResponse } from "next/server";
import {
  DUMMY_AUDIT_LOGS,
  filterDummyLogs,
} from "@/lib/audit-trail-dummy";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "50", 10)));
    const search = searchParams.get("search") || "";
    const action = searchParams.get("action") || "all";
    const category = searchParams.get("category") || "all";
    const status = searchParams.get("status") || "all";

    const filtered = filterDummyLogs(DUMMY_AUDIT_LOGS, {
      search: search || undefined,
      action: action || undefined,
      category: category || undefined,
      status: status || undefined,
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const pageIndex = Math.min(page, totalPages);
    const start = (pageIndex - 1) * limit;
    const data = filtered.slice(start, start + limit);

    return NextResponse.json({
      success: true,
      data,
      pagination: {
        page: pageIndex,
        limit,
        total,
        totalPages,
      },
    });
  } catch (e) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch audit logs", error: String(e) },
      { status: 500 }
    );
  }
}

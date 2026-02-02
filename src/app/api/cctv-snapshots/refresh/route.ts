import { NextResponse } from "next/server";
import { fetchAllSnapshots } from "@/lib/cctv-snapshot-api";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

export async function POST() {
  try {
    const { successCount, errorCount, metadata } = await fetchAllSnapshots();
    return NextResponse.json({
      success: true,
      message: `Fetched ${successCount} snapshots, ${errorCount} errors`,
      successCount,
      errorCount,
      lastUpdated: metadata.lastUpdated,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to refresh snapshots";
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}

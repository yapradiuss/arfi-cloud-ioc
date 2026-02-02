import { NextResponse } from "next/server";
import { readMetadata } from "@/lib/cctv-snapshot-api";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const metadata = readMetadata();
    if (!metadata) {
      return NextResponse.json({
        lastUpdated: 0,
        devices: [],
      });
    }
    const devices = Object.entries(metadata.devices).map(([deviceId, data]) => ({
      deviceId,
      timestamp: data.timestamp,
      success: data.success,
      imageUrl: data.success
        ? `/cctv-snapshots/${deviceId}.jpg?t=${data.timestamp}`
        : "",
    }));
    return NextResponse.json({
      lastUpdated: metadata.lastUpdated,
      devices,
    });
  } catch {
    return NextResponse.json(
      { lastUpdated: 0, devices: [] },
      { status: 500 }
    );
  }
}

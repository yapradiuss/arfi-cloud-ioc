/**
 * CCTV Snapshot API logic (from cctv-snapshot-cron.ts)
 * Fetches snapshots from external CCTV API using .env credentials.
 */

import fs from "fs";
import path from "path";

const CCTV_API_URL =
  process.env.CCTV_API_URL || "http://101.99.81.53/APIClient/getDeviceImg.php";
const CCTV_API_TOKEN = process.env.CCTV_API_TOKEN || "";
const CCTV_API_TOKEN_15 = process.env.CCTV_API_TOKEN_15 || "";
const CCTV_API_TIMEOUT = parseInt(process.env.CCTV_API_TIMEOUT || "60000", 10);

const DEVICES_NEEDING_TOKEN_15 = [
  "c8155800002f",
  "c81558000137",
  "c81558000086",
  "c8155800004c",
  "c81559000094",
  "c81558000035",
  "c815580000d1",
  "c81558000139",
  "c81558000084",
  "c81558000031",
  "c815580000ac",
  "c81558000051",
  "c815580000d9",
  "c81558000180",
  "c8155800016c",
];

export const ALL_DEVICE_IDS = [
  "c8155800002f",
  "c81558000137",
  "c81558000086",
  "c8155800004c",
  "c81559000094",
  "c81558000035",
  "c815580000d1",
  "c81558000139",
  "c81558000084",
  "c81558000031",
  "c815580000ac",
  "c81558000051",
  "c815580000d9",
  "c81558000180",
  "c8155800016c",
  "c81559000091",
  "c81558000122",
  "c8155900008e",
  "c8155900008f",
  "c815580001e1",
  "c81559000093",
  "c815050004f6",
  "c815050004f9",
  "c815050004f5",
  "c815050004de",
];

export interface SnapshotMetadata {
  lastUpdated: number;
  devices: Record<string, { timestamp: number; success: boolean }>;
}

function getTokenForDevice(deviceId: string): string {
  const normalized = String(deviceId).trim().toLowerCase();
  if (DEVICES_NEEDING_TOKEN_15.includes(normalized)) {
    return CCTV_API_TOKEN_15 || CCTV_API_TOKEN;
  }
  return CCTV_API_TOKEN;
}

function getSnapshotDir(): string {
  return path.join(process.cwd(), "public", "cctv-snapshots");
}

function ensureDir(dir: string): void {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function saveImageToFile(deviceId: string, base64Data: string, dir: string): boolean {
  try {
    const base64Image = base64Data.replace(/^data:image\/\w+;base64,/, "");
    const imageBuffer = Buffer.from(base64Image, "base64");
    const filePath = path.join(dir, `${deviceId}.jpg`);
    fs.writeFileSync(filePath, imageBuffer);
    return true;
  } catch {
    return false;
  }
}

export async function fetchSnapshotForDevice(
  deviceId: string
): Promise<{ success: boolean; error?: string }> {
  const token = getTokenForDevice(deviceId);
  if (!token) {
    return { success: false, error: "No token available" };
  }

  try {
    const body = new URLSearchParams({
      devid: String(deviceId).trim(),
      token: String(token).trim(),
    });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), CCTV_API_TIMEOUT);

    const response = await fetch(CCTV_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    const data = (await response.json()) as {
      picBase64?: string;
      msg?: string;
    };

    if (data.picBase64) {
      const base64Image = data.picBase64.startsWith("data:")
        ? data.picBase64
        : `data:image/jpeg;base64,${data.picBase64}`;
      const dir = getSnapshotDir();
      ensureDir(dir);
      const saved = saveImageToFile(deviceId, base64Image, dir);
      return saved
        ? { success: true }
        : { success: false, error: "Failed to save image file" };
    }
    return {
      success: false,
      error: data.msg || "No image data received",
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch snapshot";
    return { success: false, error: message };
  }
}

const CONCURRENCY = 5;

export async function fetchAllSnapshots(): Promise<{
  successCount: number;
  errorCount: number;
  metadata: SnapshotMetadata;
}> {
  const dir = getSnapshotDir();
  ensureDir(dir);
  const metadataPath = path.join(dir, "metadata.json");

  let metadata: SnapshotMetadata = { lastUpdated: 0, devices: {} };
  try {
    if (fs.existsSync(metadataPath)) {
      const raw = fs.readFileSync(metadataPath, "utf-8");
      metadata = JSON.parse(raw);
    }
  } catch {
    metadata = { lastUpdated: 0, devices: {} };
  }

  let successCount = 0;
  let errorCount = 0;

  for (let i = 0; i < ALL_DEVICE_IDS.length; i += CONCURRENCY) {
    const batch = ALL_DEVICE_IDS.slice(i, i + CONCURRENCY);
    const results = await Promise.allSettled(
      batch.map((deviceId) => fetchSnapshotForDevice(deviceId))
    );

    results.forEach((result, index) => {
      const deviceId = batch[index];
      const ok =
        result.status === "fulfilled" && result.value.success;
      if (ok) {
        successCount++;
        metadata.devices[deviceId] = { timestamp: Date.now(), success: true };
      } else {
        errorCount++;
        metadata.devices[deviceId] = { timestamp: Date.now(), success: false };
      }
    });

    if (i + CONCURRENCY < ALL_DEVICE_IDS.length) {
      await new Promise((r) => setTimeout(r, 500));
    }
  }

  metadata.lastUpdated = Date.now();
  try {
    fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2));
  } catch {
    // ignore
  }

  return { successCount, errorCount, metadata };
}

export function readMetadata(): SnapshotMetadata | null {
  const dir = getSnapshotDir();
  const metadataPath = path.join(dir, "metadata.json");
  try {
    if (fs.existsSync(metadataPath)) {
      const raw = fs.readFileSync(metadataPath, "utf-8");
      return JSON.parse(raw) as SnapshotMetadata;
    }
  } catch {
    // ignore
  }
  return null;
}

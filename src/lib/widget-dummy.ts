/**
 * Dummy data for IOC dashboard widgets.
 * Used when NEXT_PUBLIC_USE_WIDGET_DUMMY_DATA is not 'false' or when API fails.
 */

export const USE_WIDGET_DUMMY_DATA =
  typeof process === "undefined" || process.env.NEXT_PUBLIC_USE_WIDGET_DUMMY_DATA !== "false";

export interface DummyStreetlight {
  id: string;
  name: string;
  location: string;
  status: "online" | "offline" | "maintenance";
  brightness: number;
  lastUpdate: string;
  device_id?: string;
  device_name?: string;
  device_status?: string;
  status_power?: string;
  dim_value?: number;
}

export function getDummyStreetlights(): DummyStreetlight[] {
  return [
    { id: "SL-D1", name: "Jalan Demo 1", location: "2.69, 101.75", status: "online", brightness: 100, lastUpdate: new Date().toISOString(), device_id: "SL-D1", device_status: "ACTIVE", status_power: "ON", dim_value: 100 },
    { id: "SL-D2", name: "Jalan Demo 2", location: "2.70, 101.76", status: "online", brightness: 80, lastUpdate: new Date().toISOString(), device_id: "SL-D2", device_status: "ACTIVE", status_power: "ON", dim_value: 80 },
    { id: "SL-D3", name: "Jalan Demo 3", location: "2.71, 101.77", status: "offline", brightness: 0, lastUpdate: new Date().toISOString(), device_id: "SL-D3", device_status: "INACTIVE", status_power: "OFF", dim_value: 0 },
    { id: "SL-D4", name: "Jalan Demo 4", location: "2.68, 101.74", status: "maintenance", brightness: 50, lastUpdate: new Date().toISOString(), device_id: "SL-D4", device_status: "MAINTENANCE", status_power: "ON", dim_value: 50 },
    { id: "SL-D5", name: "Jalan Demo 5", location: "2.72, 101.78", status: "online", brightness: 90, lastUpdate: new Date().toISOString(), device_id: "SL-D5", device_status: "ACTIVE", status_power: "ON", dim_value: 90 },
  ];
}

export interface DummyEkompaunItem {
  jenis_kompaun: string;
  total: number;
}

export function getDummyEkompaunSummary(): {
  ekompaun_mpsp: DummyEkompaunItem[];
  summary: { year: number; total_records: number; jenis_kompaun_count: number };
} {
  return {
    ekompaun_mpsp: [
      { jenis_kompaun: "BYLAW KENDERAAN", total: 1250 },
      { jenis_kompaun: "BYLAW PELBAGAI", total: 890 },
      { jenis_kompaun: "BYLAW KAWASAN", total: 640 },
      { jenis_kompaun: "BYLAW PERNIAGAAN", total: 420 },
      { jenis_kompaun: "BYLAW KESIHATAN", total: 310 },
      { jenis_kompaun: "BYLAW BANGUNAN", total: 280 },
      { jenis_kompaun: "BYLAW LALU LINTAS", total: 195 },
      { jenis_kompaun: "BYLAW ALAM SEKITAR", total: 150 },
    ],
    summary: { year: 2025, total_records: 4135, jenis_kompaun_count: 8 },
  };
}

export type TaxCategory =
  | "current_income"
  | "current_arrears"
  | "current_penalty"
  | "penalty_arrears"
  | "current_warrant"
  | "warrant_arrears"
  | "other_charges"
  | "total_amount_due";

export interface DummyTaxDataItem {
  category: TaxCategory;
  label: string;
  shortLabel: string;
  amount: number;
  count: number;
}

export function getDummyTaxAnalytics(): DummyTaxDataItem[] {
  return [
    { category: "current_income", label: "Current Income", shortLabel: "Income", amount: 1250000, count: 420 },
    { category: "current_arrears", label: "Current Arrears", shortLabel: "Arrears", amount: 380000, count: 95 },
    { category: "current_penalty", label: "Current Penalty", shortLabel: "Penalty", amount: 45000, count: 22 },
    { category: "penalty_arrears", label: "Penalty Arrears", shortLabel: "Pen. Arrears", amount: 12000, count: 8 },
    { category: "current_warrant", label: "Current Warrant", shortLabel: "Warrant", amount: 28000, count: 12 },
    { category: "warrant_arrears", label: "Warrant Arrears", shortLabel: "Warr. Arrears", amount: 15000, count: 5 },
    { category: "other_charges", label: "Other Charges", shortLabel: "Others", amount: 8200, count: 18 },
    { category: "total_amount_due", label: "Total Amount Due", shortLabel: "Total", amount: 1750200, count: 580 },
  ];
}

function last7Days(): string[] {
  const out: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

export function getDummyVehicleCounting(): {
  chartData: Array<{ date: string; C01: number; C02: number; C03: number; C04: number; C05: number; C06: number }>;
  cameras: Array<{ id: string; name: string; code: string }>;
} {
  const dates = last7Days();
  const chartData = dates.map((date, i) => ({
    date,
    C01: 120 + i * 10 + Math.floor(Math.random() * 20),
    C02: 95 + i * 5 + Math.floor(Math.random() * 15),
    C03: 80 + i * 8 + Math.floor(Math.random() * 12),
    C04: 110 + i * 6 + Math.floor(Math.random() * 18),
    C05: 70 + i * 4 + Math.floor(Math.random() * 10),
    C06: 130 + i * 12 + Math.floor(Math.random() * 22),
  }));
  const cameras = [
    { id: "C01", name: "APEC Bomba", code: "C01" },
    { id: "C02", name: "Hospital Cyberjaya", code: "C02" },
    { id: "C03", name: "Persiaran Semarak Api", code: "C03" },
    { id: "C04", name: "Radius Cyberjaya", code: "C04" },
    { id: "C05", name: "Setia Eco Glades", code: "C05" },
    { id: "C06", name: "Station MRT Cyberjaya", code: "C06" },
  ];
  return { chartData, cameras };
}

export function getDummyHumanCounting(): {
  chartData: Array<Record<string, string | number>>;
  locations: Array<{ id: string; name: string }>;
} {
  const dates = last7Days();
  const locations = [
    { id: "C01", name: "C01 - IOC Tengah" },
    { id: "C02", name: "C02 - IOC Pintu Depan" },
    { id: "C03", name: "C03 - IOC Kiri" },
    { id: "C04", name: "C04 - IOC Belakang" },
    { id: "C05", name: "C05 - IOC Luar" },
    { id: "C06", name: "C06 - IOC Server" },
  ];
  const chartData = dates.map((date, i) => {
    const row: Record<string, string | number> = { date };
    locations.forEach((loc, j) => {
      row[loc.id] = 50 + i * 5 + j * 3 + Math.floor(Math.random() * 15);
    });
    return row;
  });
  return { chartData, locations };
}

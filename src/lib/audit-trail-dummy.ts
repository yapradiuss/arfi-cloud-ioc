/**
 * Dummy audit trail data for development and demo.
 * Used when no external audit API is available.
 */

export type ActionType =
  | "CREATE"
  | "UPDATE"
  | "DELETE"
  | "VIEW"
  | "LOGIN"
  | "LOGOUT"
  | "PERMISSION_CHANGE"
  | "SETTINGS_CHANGE";

export type ActionCategory = "USER" | "SYSTEM" | "SECURITY" | "DATA";

export interface DummyAuditLog {
  id: number;
  timestamp: string;
  user_id?: string;
  user_name?: string;
  user_email?: string;
  action: ActionType;
  category: ActionCategory;
  resource?: string;
  description?: string;
  ip_address?: string;
  user_agent?: string;
  status: "SUCCESS" | "FAILED";
  metadata?: Record<string, unknown>;
}

const now = Date.now();
const day = 24 * 60 * 60 * 1000;

function ts(offsetDays: number, offsetHours: number = 0): string {
  const d = new Date(now - offsetDays * day - offsetHours * 60 * 60 * 1000);
  return d.toISOString();
}

export const DUMMY_AUDIT_LOGS: DummyAuditLog[] = [
  { id: 1, timestamp: ts(0, 1), user_id: "u1", user_name: "Ahmad Rahman", user_email: "ahmad.rahman@mpsepang.gov.my", action: "LOGIN", category: "SECURITY", resource: "/login", description: "User logged in successfully", ip_address: "192.168.1.101", status: "SUCCESS" },
  { id: 2, timestamp: ts(0, 2), user_id: "u2", user_name: "Siti Aminah", user_email: "siti.aminah@mpsepang.gov.my", action: "VIEW", category: "DATA", resource: "/admin/audit-trail", description: "Viewed Audit Trail page", ip_address: "192.168.1.102", status: "SUCCESS" },
  { id: 3, timestamp: ts(0, 3), user_id: "u1", user_name: "Ahmad Rahman", user_email: "ahmad.rahman@mpsepang.gov.my", action: "UPDATE", category: "USER", resource: "/admin/users", description: "Updated user role for siti.aminah@mpsepang.gov.my", ip_address: "192.168.1.101", status: "SUCCESS" },
  { id: 4, timestamp: ts(0, 4), user_id: "u3", user_name: "Mohd Fadzli", user_email: "fadzli@mpsepang.gov.my", action: "LOGIN", category: "SECURITY", resource: "/login", description: "Failed login attempt - invalid password", ip_address: "10.0.0.55", status: "FAILED" },
  { id: 5, timestamp: ts(0, 5), user_id: "u2", user_name: "Siti Aminah", user_email: "siti.aminah@mpsepang.gov.my", action: "CREATE", category: "DATA", resource: "/admin/news-ticker", description: "Created news item: Road closure notice", ip_address: "192.168.1.102", status: "SUCCESS" },
  { id: 6, timestamp: ts(1, 1), user_id: "u1", user_name: "Ahmad Rahman", user_email: "ahmad.rahman@mpsepang.gov.my", action: "SETTINGS_CHANGE", category: "SYSTEM", resource: "/admin/settings", description: "Changed CCTV refresh interval to 5 minutes", ip_address: "192.168.1.101", status: "SUCCESS" },
  { id: 7, timestamp: ts(1, 2), user_id: "u4", user_name: "Lee Wei Ming", user_email: "weiming@mpsepang.gov.my", action: "VIEW", category: "DATA", resource: "/ioc-dashboard", description: "Viewed IOC Dashboard", ip_address: "192.168.1.105", status: "SUCCESS" },
  { id: 8, timestamp: ts(1, 3), user_id: "u2", user_name: "Siti Aminah", user_email: "siti.aminah@mpsepang.gov.my", action: "UPDATE", category: "DATA", resource: "/admin/news-ticker", description: "Updated news item ID 12", ip_address: "192.168.1.102", status: "SUCCESS" },
  { id: 9, timestamp: ts(1, 4), user_id: "u1", user_name: "Ahmad Rahman", user_email: "ahmad.rahman@mpsepang.gov.my", action: "PERMISSION_CHANGE", category: "SECURITY", resource: "/admin/users", description: "Granted admin role to weiming@mpsepang.gov.my", ip_address: "192.168.1.101", status: "SUCCESS" },
  { id: 10, timestamp: ts(1, 5), user_id: "u5", user_name: "Unknown", user_email: undefined, action: "LOGIN", category: "SECURITY", resource: "/login", description: "Failed login - user not found", ip_address: "203.0.113.42", status: "FAILED" },
  { id: 11, timestamp: ts(2, 0), user_id: "u4", user_name: "Lee Wei Ming", user_email: "weiming@mpsepang.gov.my", action: "VIEW", category: "DATA", resource: "/live-traffic-map", description: "Viewed Live Traffic Map", ip_address: "192.168.1.105", status: "SUCCESS" },
  { id: 12, timestamp: ts(2, 1), user_id: "u1", user_name: "Ahmad Rahman", user_email: "ahmad.rahman@mpsepang.gov.my", action: "DELETE", category: "DATA", resource: "/admin/news-ticker", description: "Deleted expired news item ID 8", ip_address: "192.168.1.101", status: "SUCCESS" },
  { id: 13, timestamp: ts(2, 2), user_id: "u2", user_name: "Siti Aminah", user_email: "siti.aminah@mpsepang.gov.my", action: "LOGOUT", category: "SECURITY", resource: "/login", description: "User logged out", ip_address: "192.168.1.102", status: "SUCCESS" },
  { id: 14, timestamp: ts(2, 3), user_id: "u3", user_name: "Mohd Fadzli", user_email: "fadzli@mpsepang.gov.my", action: "LOGIN", category: "SECURITY", resource: "/login", description: "User logged in successfully", ip_address: "10.0.0.55", status: "SUCCESS" },
  { id: 15, timestamp: ts(2, 4), user_id: "u4", user_name: "Lee Wei Ming", user_email: "weiming@mpsepang.gov.my", action: "VIEW", category: "DATA", resource: "/admin/users", description: "Viewed Users Management page", ip_address: "192.168.1.105", status: "SUCCESS" },
  { id: 16, timestamp: ts(3, 0), user_id: "u1", user_name: "Ahmad Rahman", user_email: "ahmad.rahman@mpsepang.gov.my", action: "VIEW", category: "DATA", resource: "/admin/audit-trail", description: "Viewed Audit Trail with filters", ip_address: "192.168.1.101", status: "SUCCESS" },
  { id: 17, timestamp: ts(3, 1), user_id: "u2", user_name: "Siti Aminah", user_email: "siti.aminah@mpsepang.gov.my", action: "CREATE", category: "USER", resource: "/admin/users", description: "Created new user account", ip_address: "192.168.1.102", status: "SUCCESS" },
  { id: 18, timestamp: ts(3, 2), user_id: "u3", user_name: "Mohd Fadzli", user_email: "fadzli@mpsepang.gov.my", action: "VIEW", category: "DATA", resource: "/ioc-dashboard", description: "Viewed IOC Dashboard", ip_address: "10.0.0.55", status: "SUCCESS" },
  { id: 19, timestamp: ts(4, 0), user_id: "u1", user_name: "Ahmad Rahman", user_email: "ahmad.rahman@mpsepang.gov.my", action: "SETTINGS_CHANGE", category: "SYSTEM", resource: "/admin/settings", description: "Updated system notification settings", ip_address: "192.168.1.101", status: "SUCCESS" },
  { id: 20, timestamp: ts(4, 1), user_id: "u5", user_name: "Unknown", user_email: undefined, action: "LOGIN", category: "SECURITY", resource: "/login", description: "Brute force attempt blocked", ip_address: "203.0.113.99", status: "FAILED" },
];

export function filterDummyLogs(
  logs: DummyAuditLog[],
  opts: { search?: string; action?: string; category?: string; status?: string }
): DummyAuditLog[] {
  let result = [...logs];
  const search = opts.search?.toLowerCase().trim();
  if (search) {
    result = result.filter(
      (log) =>
        (log.user_name?.toLowerCase().includes(search)) ||
        (log.user_email?.toLowerCase().includes(search)) ||
        (log.description?.toLowerCase().includes(search)) ||
        (log.resource?.toLowerCase().includes(search)) ||
        (log.action?.toLowerCase().includes(search)) ||
        (log.category?.toLowerCase().includes(search)) ||
        (log.ip_address?.includes(search))
    );
  }
  if (opts.action && opts.action !== "all") {
    result = result.filter((log) => log.action === opts.action);
  }
  if (opts.category && opts.category !== "all") {
    result = result.filter((log) => log.category === opts.category);
  }
  if (opts.status && opts.status !== "all") {
    result = result.filter((log) => log.status === opts.status);
  }
  return result;
}

export function getDummyStats(logs: DummyAuditLog[]): {
  total: number;
  success: number;
  failed: number;
  security: number;
} {
  return {
    total: logs.length,
    success: logs.filter((l) => l.status === "SUCCESS").length,
    failed: logs.filter((l) => l.status === "FAILED").length,
    security: logs.filter((l) => l.category === "SECURITY").length,
  };
}

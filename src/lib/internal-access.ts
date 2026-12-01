/**
 * Internal tools (launch plan, studio, packaging, fit study, visual atelier) and the
 * MS-TM01 factory tech pack are for the house only. robots.txt keeps crawlers out but
 * does not stop a visitor, so these paths require HTTP Basic auth with ADMIN_TOKEN as
 * the password (any username).
 *
 * Without ADMIN_TOKEN: open in development, hidden (404) in production.
 */
export const INTERNAL_PREFIXES = ["/launch", "/studio", "/package", "/wardrobe/study", "/admin", "/ms-tm01"] as const;

export function isInternalPath(pathname: string) {
  return INTERNAL_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

export function safeEqual(a: string, b: string) {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

export function passwordFrom(header: string | null) {
  if (!header?.startsWith("Basic ")) return null;
  try {
    const decoded = atob(header.slice(6).trim());
    const at = decoded.indexOf(":");
    return at === -1 ? null : decoded.slice(at + 1);
  } catch {
    return null;
  }
}

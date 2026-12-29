/**
 * House email, through Resend's REST API. No SDK.
 *
 *   RESEND_API_KEY   the key from Resend
 *   ORDER_ALERT_TO   where request alerts go (comma-separated for more than one)
 *   MAIL_FROM        optional; defaults to the house address
 *
 * A request is already saved before any of this runs, so a mail failure is logged and never shown
 * to the client. The daily summary is the safety net.
 */
export const HOUSE_EMAIL = "hello@madesaint.store";
const ADMIN = "https://madesaint.store/admin/requests";

export type Mail = { to: string[]; subject: string; text: string; html: string; replyTo?: string; key?: string };
export type Row = readonly [label: string, value: string | undefined];
export type Env = Record<string, string | undefined>;

export const mailReady = (env: Env = process.env) => Boolean(env.RESEND_API_KEY);
export const alertRecipients = (env: Env = process.env) => (env.ORDER_ALERT_TO ?? "").split(",").map((s) => s.trim()).filter(Boolean);

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/** Subjects are one line, whatever a client typed. */
const line = (s: string) => s.replace(/\s+/g, " ").trim().slice(0, 140);

function layout(heading: string, paragraphs: readonly string[], rows: readonly Row[], link?: { href: string; label: string }) {
  const kept = rows.filter((r): r is readonly [string, string] => Boolean(r[1]));
  const text = [heading, "", ...paragraphs, ...(kept.length ? ["", ...kept.map(([k, v]) => `${k}: ${v}`)] : []), ...(link ? ["", `${link.label}: ${link.href}`] : []), "", "MADE SAiNT"].join("\n");
  const html = `<!doctype html><html lang="en"><body style="margin:0;background:#f5f0e8;color:#1c1a17;font-family:Helvetica,Arial,sans-serif"><div style="max-width:560px;margin:0 auto;padding:36px 24px"><p style="margin:0 0 28px;font-weight:bold;letter-spacing:.04em">MADE SAiNT</p><h1 style="margin:0 0 16px;font-family:Georgia,serif;font-weight:normal;font-size:30px;line-height:1.15">${escape(heading)}</h1>${paragraphs.map((p) => `<p style="margin:0 0 14px;font-size:16px;line-height:1.55">${escape(p)}</p>`).join("")}${kept.length ? `<table role="presentation" style="width:100%;margin:22px 0;border-collapse:collapse;font-size:15px;line-height:1.45">${kept.map(([k, v]) => `<tr><td style="padding:9px 14px 9px 0;border-top:1px solid #d5ccbe;color:#6b6257;vertical-align:top;width:110px">${escape(k)}</td><td style="padding:9px 0;border-top:1px solid #d5ccbe;white-space:pre-line">${escape(v)}</td></tr>`).join("")}</table>` : ""}${link ? `<p style="margin:24px 0 0"><a href="${escape(link.href)}" style="display:inline-block;background:#B03236;color:#fff;padding:13px 20px;text-decoration:none;font-size:15px">${escape(link.label)}</a></p>` : ""}</div></body></html>`;
  return { text, html };
}

/** To the house: who, what, and one tap to answer. */
export function alertMail(o: { id: string; kind: string; name?: string; email: string; rows: readonly Row[] }, to: string[]): Mail {
  return {
    to, replyTo: o.email, key: `alert-${o.kind}-${o.id}`.toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
    subject: line(`${o.kind}: ${o.name || o.email}`),
    ...layout(o.kind, ["Reply to this email to answer the client directly."], [["Client", o.name], ["Email", o.email], ...o.rows, ["Reference", o.id]], { href: ADMIN, label: "See all requests" }),
  };
}

/** To the client. Carries only house words and catalogue names, never the free text they typed. */
export function receiptMail(o: { id: string; email: string; interest?: boolean; rows: readonly Row[] }): Mail {
  const heading = o.interest ? "We have your note." : "We have your request.";
  const body = o.interest
    ? ["Thank you. We will write when this piece opens for orders. Nothing has been charged."]
    : ["Thank you. A person will read it and reply with cloth, fit, the total price and a delivery estimate.", "Nothing has been charged, and nothing is made until you say yes. If you want to add something, reply to this email."];
  return { to: [o.email], replyTo: HOUSE_EMAIL, key: `receipt-${o.id}`.toLowerCase(), subject: heading.replace(/\.$/, "") + " | MADE SAiNT", ...layout(heading, body, [...o.rows, ["Reference", o.id]]) };
}

export function summaryMail(items: readonly { id: string; kind: string; name?: string; email: string }[], to: string[], day: string): Mail {
  const n = items.length;
  const heading = n === 1 ? "One request since yesterday." : `${n} requests since yesterday.`;
  return { to, key: `summary-${day}`, subject: heading.replace(/\.$/, ""), ...layout(heading, ["Check that each one has had a reply."], items.map((i) => [i.kind, `${i.name || "No name"}\n${i.email}\n${i.id}`] as const), { href: ADMIN, label: "See all requests" }) };
}

async function call(path: string, body: object, key?: string, env: Env = process.env, send: typeof fetch = fetch) {
  const res = await send(`https://api.resend.com${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json", ...(key ? { "Idempotency-Key": key } : {}) },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Resend ${path} answered ${res.status}`);
}

/** Sends, or says in the log why it could not. Never throws. */
export async function sendMail(mail: Mail, env: Env = process.env, send: typeof fetch = fetch): Promise<boolean> {
  if (!mailReady(env) || !mail.to.length) {
    console.warn(`Email not sent (${mail.key ?? mail.subject}): ${mailReady(env) ? "no recipient" : "RESEND_API_KEY is not set"}.`);
    return false;
  }
  try {
    await call("/emails", { from: env.MAIL_FROM || `MADE SAiNT <${HOUSE_EMAIL}>`, to: mail.to, subject: mail.subject, text: mail.text, html: mail.html, reply_to: mail.replyTo }, mail.key, env, send);
    return true;
  } catch (e) {
    console.error(`Email failed (${mail.key ?? mail.subject}):`, e instanceof Error ? e.message : e);
    return false;
  }
}

/** Tell the house, then thank the client. */
export async function announce(o: { id: string; kind: string; name?: string; email: string; interest?: boolean; rows: readonly Row[]; clientRows: readonly Row[] }) {
  await Promise.all([sendMail(alertMail(o, alertRecipients())), sendMail(receiptMail({ ...o, rows: o.clientRows }))]);
}

/** Campaign list. Only people who asked. The event starts the welcome automation, if one is switched on. */
export async function joinLetters(email: string, env: Env = process.env, send: typeof fetch = fetch) {
  await call("/contacts", { email, unsubscribed: false }, undefined, env, send);
  await call("/events/send", { event: "letters.joined", email }, undefined, env, send).catch((e) => console.warn("Welcome event not accepted:", e instanceof Error ? e.message : e));
}

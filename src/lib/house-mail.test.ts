import { test } from "node:test";
import assert from "node:assert/strict";
import { alertMail, alertRecipients, joinLetters, receiptMail, sendMail, summaryMail } from "@/lib/house-mail";

const env = { RESEND_API_KEY: "re_test", ORDER_ALERT_TO: "a@example.org, b@example.org" };

test("an alert goes to every house address and replies reach the client", () => {
  const mail = alertMail({ id: "MC-1", kind: "Private Wardrobe request", name: "Ana\nBcc: x", email: "ana@example.org", rows: [["Note", "<b>hi</b>"], ["Size", undefined]] }, alertRecipients(env));
  assert.deepEqual(mail.to, ["a@example.org", "b@example.org"]);
  assert.equal(mail.replyTo, "ana@example.org");
  assert.ok(!mail.subject.includes("\n"));
  assert.ok(!mail.html.includes("<b>hi</b>"));
  assert.ok(!mail.text.includes("Size"));
});

test("the client receipt says nothing is charged", () => {
  const mail = receiptMail({ id: "MS-1", email: "ana@example.org", rows: [["Piece", "Saint Fold"]] });
  assert.match(mail.text, /Nothing has been charged/);
  assert.match(mail.text, /MS-1/);
});

test("a mail failure never reaches the caller, and nothing is sent without a key", async () => {
  let calls = 0;
  const refuse = (async () => { calls++; return new Response("no", { status: 500 }); }) as typeof fetch;
  const mail = summaryMail([{ id: "MC-1", kind: "Request", email: "ana@example.org" }], ["a@example.org"], "2026-12-28");
  assert.equal(await sendMail(mail, env, refuse), false);
  assert.equal(calls, 1);
  assert.equal(await sendMail(mail, {}, refuse), false);
  assert.equal(calls, 1);
});

test("a repeated send carries the same key, so it arrives once", async () => {
  const keys: (string | null)[] = [];
  const accept = (async (_url: unknown, init?: RequestInit) => { keys.push(new Headers(init?.headers).get("Idempotency-Key")); return Response.json({ id: "1" }); }) as typeof fetch;
  const mail = receiptMail({ id: "MS-1", email: "ana@example.org", rows: [] });
  assert.equal(await sendMail(mail, env, accept), true);
  await sendMail(mail, env, accept);
  assert.equal(keys[0], keys[1]);
  assert.ok(keys[0]);
});

test("joining the letters survives a welcome automation that is not set up", async () => {
  const paths: string[] = [];
  const partial = (async (url: string) => { paths.push(new URL(url).pathname); return url.endsWith("/events/send") ? new Response("", { status: 404 }) : Response.json({ id: "1" }); }) as unknown as typeof fetch;
  await joinLetters("ana@example.org", env, partial);
  assert.deepEqual(paths, ["/contacts", "/events/send"]);
});

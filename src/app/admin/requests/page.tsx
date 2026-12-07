import type { Metadata } from "next";
import { listReservations, type Reservation } from "@/lib/preorders";
import { listCommissions, type CommissionRecord } from "@/lib/commissions";
import { footwearOrderById } from "@/lib/footwear-orders";
import { storeMode } from "@/lib/record-store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Client requests", robots: { index: false, follow: false } };

const KIND: Record<Reservation["kind"], string> = { request: "Order request", preorder: "Card checkout", waitlist: "Interest" };
const when = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/New_York" });
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

async function load<T>(fn: () => Promise<T[]>) {
  try {
    return { rows: await fn(), error: null as string | null };
  } catch (e) {
    return { rows: [] as T[], error: e instanceof Error ? e.message : "Could not load records." };
  }
}

/** House-only (Basic auth via middleware). Newest first. */
export default async function RequestsPage() {
  const mode = storeMode();
  const [reservations, commissions] = await Promise.all([
    load<Reservation>(listReservations),
    load<CommissionRecord>(listCommissions),
  ]);
  const footwear = [...reservations.rows].reverse();
  const wardrobe = [...commissions.rows].reverse();
  const storage =
    mode === "postgres"
      ? "database"
      : mode === "file"
        ? "local file (development)"
        : "not configured. Set DATABASE_URL; requests cannot be saved";

  return (
    <main className="mx-auto max-w-[1200px] px-5 py-10 text-[#1c1a17] md:px-8">
      <p className="text-[11px] tracking-[0.2em] text-[#1c1a17]/55 uppercase">MADE SAiNT · House only</p>
      <h1 className="mt-2 font-serif text-4xl">Client requests</h1>
      <p className="mt-2 text-sm text-[#1c1a17]/65">Storage: {storage}</p>

      <section className="mt-10">
        <h2 className="font-serif text-2xl">Footwear ({footwear.length})</h2>
        {reservations.error ? <p className="mt-3 text-sm text-[#B03236]">{reservations.error}</p> : null}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="border-b border-[#1c1a17]/20 text-[11px] tracking-[0.12em] text-[#1c1a17]/55 uppercase">
              <tr>
                {["Received", "Type", "Status", "Piece", "Size", "Amount", "Client", "Note", "Ref"].map((h) => (
                  <th key={h} className="py-2 pr-4 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {footwear.map((r) => (
                <tr key={r.id} className="border-b border-[#1c1a17]/10 align-top">
                  <td className="py-3 pr-4 whitespace-nowrap">{when(r.createdAt)}</td>
                  <td className="py-3 pr-4">{KIND[r.kind] ?? r.kind}</td>
                  <td className="py-3 pr-4">{r.status}</td>
                  <td className="py-3 pr-4">{footwearOrderById(r.productId)?.name ?? r.productId}</td>
                  <td className="py-3 pr-4">{r.size ? `US ${r.size}` : "—"}</td>
                  <td className="py-3 pr-4 tabular-nums">{r.amountUsd ? usd(r.amountUsd) : "—"}</td>
                  <td className="py-3 pr-4">
                    {r.name ? <span className="block">{r.name}</span> : null}
                    <a href={`mailto:${r.email}`} className="underline underline-offset-2">
                      {r.email}
                    </a>
                  </td>
                  <td className="max-w-[260px] py-3 pr-4 text-[#1c1a17]/70">{r.note ?? ""}</td>
                  <td className="py-3 pr-4 font-mono text-xs">{r.id}</td>
                </tr>
              ))}
              {footwear.length === 0 && !reservations.error ? (
                <tr>
                  <td colSpan={9} className="py-6 text-[#1c1a17]/55">
                    No footwear requests yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-2xl">Private Wardrobe ({wardrobe.length})</h2>
        {commissions.error ? <p className="mt-3 text-sm text-[#B03236]">{commissions.error}</p> : null}
        <ul className="mt-4 divide-y divide-[#1c1a17]/10 border-y border-[#1c1a17]/10">
          {wardrobe.map((c) => (
            <li key={c.id} className="grid gap-2 py-4 text-sm md:grid-cols-[180px_1fr]">
              <div>
                <p>{when(c.createdAt)}</p>
                <p className="font-mono text-xs text-[#1c1a17]/55">{c.id}</p>
              </div>
              <div>
                <p>
                  <span className="font-serif text-lg">{c.name || "Unnamed"}</span>{" "}
                  <a href={`mailto:${c.email}`} className="underline underline-offset-2">
                    {c.email}
                  </a>
                  {c.role ? <span className="text-[#1c1a17]/55"> · {c.role}</span> : null}
                </p>
                <p className="mt-1 text-[#1c1a17]/70">
                  {[c.scope, c.lookName, c.lineName, ...(c.pieceNames ?? [])].filter(Boolean).join(" · ")}
                </p>
                {c.note ? <p className="mt-1">{c.note}</p> : null}
                {[c.settings, c.desiredDates, c.timing, c.budget].some(Boolean) ? (
                  <p className="mt-1 text-[#1c1a17]/60">
                    {[c.settings, c.desiredDates, c.timing, c.budget].filter(Boolean).join(" · ")}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
          {wardrobe.length === 0 && !commissions.error ? (
            <li className="py-6 text-sm text-[#1c1a17]/55">No Private Wardrobe requests yet.</li>
          ) : null}
        </ul>
      </section>
    </main>
  );
}

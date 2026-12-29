import type { Metadata } from "next";
import Link from "next/link";
import { PlainPage } from "@/components/house/plain-page";
import { HOUSE_EMAIL } from "@/lib/house-mail";

export const metadata: Metadata = { title: "Terms", description: "How requests, prices, payment, delivery, cancellation and returns work at MADE SAiNT.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return <PlainPage title="Terms" updated="28 December 2026" sections={[
    { title: "Requests and orders", body: <><p>A request is a question, not an order. We reply with a proposal: cloth, size or measurements, total price, delivery estimate, and the cancellation and return terms for your piece.</p><p>It becomes an order when you accept the proposal and pay. We may decline a request, or correct a mistake in a price or description, before you pay.</p></> },
    { title: "Prices and payment", body: <p>Prices are in US dollars, before tax, delivery and any import duty. Your proposal shows the total we will charge. Duties are charged by your own country and are yours to pay, unless the proposal says otherwise.</p> },
    { title: "Pictures and cloth", body: <p>Our pictures show the design your piece is made from. Screens change colour, and cloth varies a little from roll to roll. The cloth and measurements in your proposal are the ones that count.</p> },
    { title: "Measurements", body: <p>Please check the measurements in your proposal before you accept. We make to those numbers.</p> },
    { title: "Delivery", body: <p>Delivery dates are estimates. If yours changes, we will tell you and explain your options.</p> },
    { title: "Cancellation, returns and faults", body: <><p>Because each piece is made for one person, the cancellation and return terms are in your proposal. Read them before you pay.</p><p>If a piece arrives damaged, or isn’t what you agreed to, write to us with a photograph and we will put it right. Nothing here takes away the rights the law gives you.</p></> },
    { title: "Our work", body: <p>The designs, words, pictures and marks on this site belong to MADE SAiNT or are used with permission, except for the public domain paintings we credit. Please don’t copy or sell them.</p> },
    { title: "Using this site", body: <p>Use it honestly and don’t try to break it. We work to keep it accurate and available, but we can’t promise it will always be either. These terms follow the law of New Jersey, and any protection your own country guarantees you.</p> },
    { title: "Questions", body: <p>Write to <a href={`mailto:${HOUSE_EMAIL}`}>{HOUSE_EMAIL}</a>. See also our <Link href="/privacy">privacy notice</Link>.</p> },
  ]} />;
}

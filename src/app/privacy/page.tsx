import type { Metadata } from "next";
import { PlainPage } from "@/components/house/plain-page";
import { HOUSE_EMAIL } from "@/lib/house-mail";

export const metadata: Metadata = { title: "Privacy", description: "What MADE SAiNT asks for, why, who helps us handle it, and how to have it deleted.", alternates: { canonical: "/privacy" } };
const Mail = () => <a href={`mailto:${HOUSE_EMAIL}`}>{HOUSE_EMAIL}</a>;

export default function PrivacyPage() {
  return <PlainPage title="Privacy" updated="28 December 2026" sections={[
    { title: "What we ask for", body: <><p>When you send a request, we ask for your name and email. You can also give us your country, sizes, measurements, dates and a note. We use these to answer you, make your clothes and deliver them.</p><p>If you join our letters, we keep your email address to send them. Every letter has an unsubscribe link.</p></> },
    { title: "What stays on your device", body: <p>Your closet, saved looks and fit are stored in your own browser. We see them only if you send them with a request. Clear your browser data to remove them. We don’t use advertising cookies or track you across other sites.</p> },
    { title: "Who helps us", body: <><p>We don’t sell or rent your information, or share it for advertising. We share only what is needed with the companies that host the site and store its records, send our email (Resend), take payment (Stripe), and make or deliver your order. Your card details go to Stripe, not to us.</p><p>Some of them work outside your country. We may also have to share information when the law requires it.</p></> },
    { title: "How long we keep it", body: <p>We keep requests and orders while we are helping you, and afterwards for as long as tax and legal records require. We remove you from the letters when you unsubscribe.</p> },
    { title: "Your choices", body: <p>You can ask to see, correct or delete what we hold about you. Write to <Mail />. We may need to confirm it is you, and we will tell you if the law requires us to keep something.</p> },
    { title: "Children", body: <p>This site is for adults. We don’t knowingly collect information from children under 13. If you think a child has written to us, tell us and we will delete it.</p> },
    { title: "Changes and questions", body: <p>If this notice changes, the new version and its date will be here. Questions go to <Mail />.</p> },
  ]} />;
}

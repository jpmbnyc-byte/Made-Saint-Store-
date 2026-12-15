import { redirect } from "next/navigation";
import { LOOK_JEANS } from "@/lib/integrated-denim";

export default function LegacyDenimPreviewPage() {
  redirect(LOOK_JEANS.href);
}

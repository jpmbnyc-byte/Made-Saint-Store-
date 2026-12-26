"use client";
import { useCallback, useEffect, useState } from "react";
import { emptyTaste, readTaste, TASTE_STORAGE_KEY, type TasteProfile } from "@/lib/style-taste";
import { emptyFit, FIT_STORAGE_KEY, readFit, type FitProfile } from "@/lib/fit-profile";

/**
 * Taste follows the client within a sitting. It is written down only after they say yes, and
 * "no" is itself remembered so the house does not ask twice.
 */
export function useTaste() {
  const [taste, setTaste] = useState<TasteProfile>(() => emptyTaste());
  const [consent, setConsent] = useState<"unasked" | "yes" | "no">("unasked");
  useEffect(() => {
    const load = (raw: string | null) => {
      const stored = readTaste(raw);
      setConsent(raw === null ? "unasked" : stored.enabled ? "yes" : "no");
      setTaste(stored.enabled ? stored : emptyTaste());
    };
    try { load(localStorage.getItem(TASTE_STORAGE_KEY)); } catch { setConsent("no"); }
    const sync = (e: StorageEvent) => { if (e.key === TASTE_STORAGE_KEY) load(e.newValue); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  const write = (value: TasteProfile) => { try { localStorage.setItem(TASTE_STORAGE_KEY, JSON.stringify(value)); return true; } catch { return false; } };
  const update = useCallback((next: TasteProfile) => { setTaste(next); if (consent === "yes") write(next); }, [consent]);
  const answer = useCallback((yes: boolean) => { const kept = write(yes ? taste : emptyTaste(false)); setConsent(yes && kept ? "yes" : "no"); }, [taste]);
  const clear = useCallback(() => { const blank = emptyTaste(); setTaste(blank); if (consent === "yes") write(blank); }, [consent]);
  return { taste, consent, update, answer, clear };
}

/** The fit profile: kept for this visit, or on this device when the client asks. */
export function useFit() {
  const [fit, setFit] = useState<FitProfile>(() => emptyFit());
  const [kept, setKept] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const local = readFit(localStorage.getItem(FIT_STORAGE_KEY));
      const found = local ?? readFit(sessionStorage.getItem(FIT_STORAGE_KEY));
      if (found) setFit(found);
      setKept(Boolean(local));
    } catch { /* Storage is unavailable; the profile lasts as long as this page. */ }
    setReady(true);
  }, []);
  const store = (next: FitProfile, keep: boolean) => {
    try {
      const raw = JSON.stringify(next);
      sessionStorage.setItem(FIT_STORAGE_KEY, raw);
      if (keep) localStorage.setItem(FIT_STORAGE_KEY, raw); else localStorage.removeItem(FIT_STORAGE_KEY);
      return true;
    } catch { return false; }
  };
  return {
    fit, kept, ready,
    update: (next: FitProfile) => { setFit(next); store(next, kept); },
    keep: (yes: boolean) => { const ok = store(fit, yes); setKept(yes && ok); return ok; },
    clear: () => { setFit(emptyFit()); setKept(false); try { sessionStorage.removeItem(FIT_STORAGE_KEY); localStorage.removeItem(FIT_STORAGE_KEY); } catch { /* nothing stored */ } },
  };
}

export async function shareLink(title: string, path: string): Promise<string> {
  const url = window.location.origin + path;
  if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
    try { await navigator.share({ title, url }); return ""; }
    catch (e) { if (e instanceof DOMException && e.name === "AbortError") return ""; }
  }
  try { await navigator.clipboard.writeText(url); return "Link copied."; }
  catch { return "Your browser would not copy the link. Save the look to My Closet instead."; }
}

import type { Brief, Candidate, Direction, Fit, Occasion, Palette, Role } from "@/lib/style-edit";

export const TASTE_STORAGE_KEY = "ms.style-taste.v1";
const MAX_EVENTS = 120;
const maxAffinity = 3;
type Signal = "keep" | "pass" | "save";
type Context = Pick<Brief, "occasion" | "direction">;
type TasteEvent = Context & {
  id: string; color: string; role: Role; styles: Direction[]; fit: Fit; tones: Palette[];
  signal: Signal;
};
export type TasteProfile = {version:1; enabled:boolean; events:TasteEvent[]};
export const emptyTaste = (enabled=true):TasteProfile => ({version:1,enabled,events:[]});

const roles = ["top","bottom","shoe","layer","accessory"] as const;
const occasions = ["everyday","travel","arrival","dinner","work"] as const;
const directions = ["minimal","tailored","sport","expressive"] as const;
const fits = ["relaxed","structured","balanced"] as const;
const palettes = ["dark","earth","light","blue","accent","open"] as const;
const signals = ["keep","pass","save"] as const;
const member = <T extends string>(values:readonly T[], value:unknown):value is T =>
  typeof value==="string" && (values as readonly string[]).includes(value);
const bounded = (value:unknown):value is string =>
  typeof value==="string" && value.length>0 && value.length<=120;
function validEvent(value:unknown):value is TasteEvent {
  if (!value || typeof value!=="object") return false;
  const e=value as Record<string,unknown>;
  return bounded(e.id) && bounded(e.color) && member(roles,e.role) && member(occasions,e.occasion) &&
    member(directions,e.direction) && member(fits,e.fit) && member(signals,e.signal) &&
    Array.isArray(e.styles) && e.styles.length<=directions.length && e.styles.every(x=>member(directions,x)) &&
    Array.isArray(e.tones) && e.tones.length<=palettes.length && e.tones.every(x=>member(palettes,x));
}
/** Only explicit, low-risk preference signals. No identity, price, budget, payment, or browsing history. */
export function readTaste(raw:string|null):TasteProfile {
  if(!raw) return emptyTaste();
  try {
    const data=JSON.parse(raw);
    if(data?.version!==1 || typeof data.enabled!=="boolean" || !Array.isArray(data.events)) return emptyTaste();
    if(!data.enabled) return emptyTaste(false);
    return {version:1,enabled:true,events:data.events.slice(-MAX_EVENTS).filter(validEvent)};
  } catch { return emptyTaste(); }
}

function sameContext(e:TasteEvent,p:Candidate,b:Context) {
  return e.id===p.id && e.color===p.color && e.occasion===b.occasion && e.direction===b.direction;
}
/** One explicit vote and one saved signal at most per variant and context. A later vote replaces the earlier vote. */
export function recordTaste(profile:TasteProfile,p:Candidate,b:Context,signal:Signal):TasteProfile {
  if(!profile.enabled) return profile;
  const event:TasteEvent={id:p.id,color:p.color,role:p.role,styles:p.styles,fit:p.fit,tones:p.tones,occasion:b.occasion,direction:b.direction,signal};
  if(!validEvent(event)) return profile;
  const equivalent=profile.events.find(e=>sameContext(e,p,b) && (e.signal==="save")===(signal==="save"));
  if(equivalent?.signal===signal) return profile;
  const events=profile.events.filter(e=>!(sameContext(e,p,b) && (e.signal==="save")===(signal==="save")));
  return {...profile,events:[...events,event].slice(-MAX_EVENTS)};
}
export function undoTaste(profile:TasteProfile,p:Candidate,b:Context,signal:"keep"|"pass"):TasteProfile {
  return {...profile,events:profile.events.filter(e=>!(sameContext(e,p,b)&&e.signal===signal))};
}
export function tasteVote(profile:TasteProfile,p:Candidate,b:Context):"keep"|"pass"|undefined {
  if(!profile.enabled)return;
  const recent=profile.events.findLast(e=>sameContext(e,p,b)&&e.signal!=="save");
  return recent?.signal === "keep" || recent?.signal === "pass" ? recent.signal : undefined;
}
export function rememberEdit(profile:TasteProfile,pieces:Candidate[],b:Context):TasteProfile {
  return pieces.reduce((next,p)=>recordTaste(next,p,b,"save"),profile);
}

/** A bounded contextual ranking signal, not an engagement or spend model.
 * Exact product/colour preference carries the most weight. Shared traits gently generalize
 * across variants; cross-context signals are weaker. Recent, explicit votes outweigh saves.
 */
export function tasteAffinity(profile:TasteProfile,p:Candidate,b:Context):number {
  if(!profile.enabled || !profile.events.length) return 0;
  let net=0;
  for (let i=0;i<profile.events.length;i++){
    const e=profile.events[i];
    if(e.role!==p.role)continue;
    const exact=e.id===p.id&&e.color===p.color;
    const sameProduct=e.id===p.id;
    const style=e.styles.some(t=>p.styles.includes(t));
    const tone=e.tones.some(t=>t!=="open"&&p.tones.includes(t));
    const similarity=exact?1:sameProduct?0.55:0.1*Number(style)+0.17*Number(tone)+0.08*Number(e.fit===p.fit);
    if(!similarity)continue;
    const context=e.occasion===b.occasion&&e.direction===b.direction?1:
      e.occasion===b.occasion||e.direction===b.direction?0.55:0.25;
    const recency=0.5+0.5*(i+1)/profile.events.length;
    const weight=e.signal==="keep"?2:e.signal==="pass"?-2.5:0.65;
    net+=weight*similarity*context*recency;
  }
  // Saturation avoids repeated events overwhelming the customer's current brief.
  return maxAffinity*Math.tanh(net/maxAffinity);
}

"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCloset } from "@/components/line/store";
import { saveMixedLook } from "@/lib/closet";
import { curate, keyOf, type Brief, type Candidate, type Edit } from "@/lib/style-edit";
import { emptyTaste, readTaste, recordTaste, rememberEdit, tasteVote, undoTaste, TASTE_STORAGE_KEY, type TasteProfile } from "@/lib/style-taste";
import { formatCollectionPrice as money } from "@/lib/launch-assortment";

const initial: Brief = {budget:2000,occasion:"arrival",direction:"minimal",fit:"balanced",palette:"earth",minimum:3,single:true,capsule:false};
const fields = [
 ["occasion","Dressing for",[["everyday","Everyday"],["travel","Travel"],["arrival","Arrival / tunnel"],["dinner","Dinner / event"],["work","Work / meetings"]]],
 ["direction","Style direction",[["minimal","Quiet / minimal"],["tailored","Leisure tailoring"],["sport","Sport / movement"],["expressive","Statement"]]],
 ["fit","Fit direction",[["balanced","Balanced"],["relaxed","Relaxed"],["structured","Structured"]]],
 ["palette","Color direction",[["earth","Earth & stone"],["dark","Dark tones"],["light","Light neutrals"],["blue","Blues"],["accent","Color accent"],["open","Open palette"]]],
] as const;
const option="min-h-11 border border-[#1c1a17]/20 px-3 py-2 text-sm transition-colors hover:border-[#1c1a17]";
const chosen=" !border-[#1c1a17] bg-[#1c1a17] text-white";
const secondary="min-h-11 border border-[#1c1a17]/30 px-4 py-2 text-sm hover:border-[#B03236]";
const primary="min-h-12 bg-[#1c1a17] px-5 py-3 text-sm text-white hover:bg-[#B03236] disabled:opacity-40";
export function StyleEdit({catalogue}:{catalogue:Candidate[]}) {
  const [brief,setBrief]=useState<Brief>(initial);
  const [submitted,setSubmitted]=useState<Brief|null>(null);
  const [briefOpen,setBriefOpen]=useState(true);
  const [results,setResults]=useState<Edit[]>([]);
  const [active,setActive]=useState(0);
  const [locks,setLocks]=useState<string[]>([]);
  const [message,setMessage]=useState("");
  const [lookIndex,setLookIndex]=useState(0);
  const closet=useCloset();
  const [taste,setTaste]=useState<TasteProfile>(()=>emptyTaste());
  const [tasteNotice,setTasteNotice]=useState("");
  const resultPanel=useRef<HTMLDivElement>(null);
  const rankSnapshot=useRef("");
  useEffect(()=>{
    try{setTaste(readTaste(localStorage.getItem(TASTE_STORAGE_KEY)));}
    catch{setTasteNotice("Taste memory is available for this visit only.");}
    const sync=(event:StorageEvent)=>{
      if(event.key===TASTE_STORAGE_KEY || event.key===null)setTaste(readTaste(event.key===null?null:event.newValue));
    };
    window.addEventListener("storage",sync);
    return()=>window.removeEventListener("storage",sync);
  },[]);
  function updateTaste(next:TasteProfile,notice="") {
    setTaste(next);
    try{localStorage.setItem(TASTE_STORAGE_KEY,JSON.stringify(next));setTasteNotice(notice);}
    catch{setTasteNotice("Taste memory is available for this visit only.");}
  }
  useEffect(()=>{
    if(submitted){
      resultPanel.current?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
    }
  },[submitted]);

  useEffect(()=>{
    const q=new URLSearchParams(window.location.search);
    if(q.get("brief")!=="1")return;
    const b={...initial};
    const budget=Number(q.get("budget")), minimum=Number(q.get("minimum"));
    if(Number.isFinite(budget)&&budget>0&&budget<=100000)b.budget=budget;
    if(Number.isInteger(minimum)&&minimum>=3&&minimum<=8)b.minimum=minimum;
    for(const [key,,options] of fields){
      const value=q.get(key);
      if(options.some(([valid])=>valid===value))Object.assign(b,{[key]:value});
    }
    b.single=q.get("single")!=="0";b.capsule=q.get("capsule")==="1";
    if(!b.single&&!b.capsule)b.single=true;
    b.minimum=b.capsule?Math.max(5,b.minimum):Math.min(5,b.minimum);
    setBrief(b);
  },[]);
  const edit=results[active];
  const displayed = edit?.looks[lookIndex] ?? edit?.looks[0] ?? [];
  const dirty=submitted!==null && JSON.stringify(submitted)!==JSON.stringify(brief);
  function generate(e:FormEvent) {
    e.preventDefault();
    rankSnapshot.current=JSON.stringify([[],taste]);
    setBriefOpen(false);setSubmitted({...brief});setResults(curate(catalogue,brief,[],taste));setActive(0);setLocks([]);setLookIndex(0);setMessage("");
  }
  function refine() {
    const alternatives=curate(catalogue,brief,locks,taste);
    if(!alternatives.length){setMessage("No other complete edit meets these locked pieces and budget.");return;}
    const signature=edit?.pieces.map(keyOf).sort().join("|");
    const current=alternatives.findIndex(x=>x.pieces.map(keyOf).sort().join("|")===signature);
    const snapshot=JSON.stringify([locks,taste]);
    const changed=rankSnapshot.current!==snapshot;
    rankSnapshot.current=snapshot;
    // After feedback, start with the newly best-ranked alternative. Otherwise cycle the set.
    const next=changed?(current===0&&alternatives.length>1?1:0):current<0?0:(current+1)%alternatives.length;
    if(alternatives[next].pieces.map(keyOf).sort().join("|")===signature){setMessage("This is the only matching edit in the current search.");return;}
    setResults(alternatives);setActive(next);setLookIndex(0);setMessage("");
  }
  function save() {
    if(!edit)return;
    const now=new Date().toISOString();
    const slug="style-edit-"+edit.pieces.map(keyOf).sort().join("|");
    closet.commit(saveMixedLook(closet.data,{slug,title:"The Edit — "+brief.occasion,pieces:edit.pieces.map(p=>({ref:p.id,kind:"house",color:p.color}))},now));
    updateTaste(rememberEdit(taste,edit.pieces,submitted??brief),taste.enabled?"Saved choices will quietly inform your next edit.":"");
    setMessage("Saved to My Closet.");
  }
  function keepPiece(p:Candidate){
    if(!submitted)return;
    const kept=locks.includes(keyOf(p));
    setLocks(prev=>kept?prev.filter(k=>k!==keyOf(p)):[...prev,keyOf(p)]);
    if(taste.enabled)updateTaste(kept?undoTaste(taste,p,submitted,"keep"):recordTaste(taste,p,submitted,"keep"));
  }
  function passPiece(p:Candidate){
    if(!submitted||!taste.enabled)return;
    const passed=tasteVote(taste,p,submitted)==="pass";
    setLocks(prev=>prev.filter(k=>k!==keyOf(p)));
    updateTaste(passed?undoTaste(taste,p,submitted,"pass"):recordTaste(taste,p,submitted,"pass"));
    setMessage(passed?"Preference removed.":"Noted. Your next edit will favor other pieces.");
  }
  const format = submitted?.capsule ? "Capsule" : "Single look";
  const summary=edit ? edit.pieces.map(p=>p.id+" / "+p.color).join("; ") : "";
  const inquiry=edit && submitted ? "/wardrobe?"+new URLSearchParams({scope:"look",note:"The Edit — "+format+"; budget "+money(submitted.budget)+"; "+summary+". Subtotal "+money(edit.total)+". Confirm fit and final quote."}).toString()+"#introduction" : "";
  async function challenge() {
    const q=new URLSearchParams({brief:"1",budget:String(brief.budget),occasion:brief.occasion,direction:brief.direction,fit:brief.fit,palette:brief.palette,minimum:String(brief.minimum),single:brief.single?"1":"0",capsule:brief.capsule?"1":"0"});
    try{await navigator.clipboard.writeText(window.location.origin+"/look/edit?"+q.toString());setMessage("Brief copied. Share the same challenge with your circle.");}
    catch{setMessage("Copy unavailable in this browser.");}
  }
  async function copy() {
    if(!edit) return;
    const value="MADE SAiNT — The Edit\n"+format+" · "+money(edit.total)+"\n"+edit.pieces.map(p=>p.name+" — "+p.color+" · "+money(p.price)+"\n"+window.location.origin+p.href).join("\n")+"\nExplore: "+window.location.origin+"/look/edit";
    try{await navigator.clipboard.writeText(value);setMessage("Edit copied. Share it with your circle.");}
    catch{setMessage("Copy unavailable. You can still save your edit to My Closet.");}
  }
  const occasionOptions=fields[0][2];
  const paletteColors:Record<string,string>={earth:"#81715a",dark:"#272725",light:"#e4d9c5",blue:"#3e5268",accent:"#B03236",open:"linear-gradient(135deg,#bca58a 0 33%,#59635b 33% 66%,#272725 66%)"};
  const selectedLabel=(key: "occasion"|"direction"|"fit"|"palette")=>fields.find(f=>f[0]===key)?.[2].find(([v])=>v===brief[key])?.[1];
  const visiblePieces=submitted?.capsule ? displayed : edit?.pieces??[];
  function changeMode(capsule:boolean){
    setBrief(b=>({...b,single:!capsule,capsule,minimum:capsule?Math.max(5,b.minimum):Math.min(5,b.minimum)}));
  }
  return <section className="mx-auto max-w-[1440px] px-4 pb-14 pt-4 text-[#1c1a17] sm:px-8 md:pt-8 lg:px-12">
    <div className="mb-4 flex items-center justify-between border-b border-black/15 pb-3">
      <span className="text-[10px] uppercase tracking-[.2em]">MADE SAiNT / Private styling</span>
      <Link href="/look" className="text-xs underline underline-offset-4">Manual builder</Link>
    </div>
    {briefOpen ? <div className="grid overflow-hidden bg-[#faf8f4] md:grid-cols-[1fr_1fr]">
      <div className="relative min-h-[215px] overflow-hidden bg-[#554239] sm:min-h-[300px] md:min-h-[640px]">
        <Image src="/editorial/tonal/launch/olive-umber-look.webp" alt="House styling: olive leisure tailoring" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[center_32%] md:object-center"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"/>
        <div className="absolute bottom-4 left-5 right-5 text-white md:bottom-8 md:left-8">
          <p className="text-[10px] uppercase tracking-[.22em]">House styling</p>
          <p className="mt-1 font-serif text-2xl md:text-4xl">Dressed with intention.</p>
        </div>
      </div>
      <div className="px-5 py-6 sm:px-8 md:flex md:flex-col md:justify-center md:px-10 md:py-9 lg:px-14">
        <h1 className="font-serif text-[44px] leading-none tracking-tight md:text-6xl">The Edit.</h1>
        <p className="mt-2 text-sm text-black/65">A personal selection, composed by the house.</p>
        <form className="mt-6 space-y-5" onSubmit={generate}>
          <fieldset>
            <legend className="mb-2 text-[11px] uppercase tracking-[.14em]">What are we dressing?</legend>
            <div className="grid grid-cols-2 gap-2">
              {([false,true] as const).map(capsule=><button key={String(capsule)} type="button" aria-pressed={brief.capsule===capsule} onClick={()=>changeMode(capsule)} className={"min-h-[72px] border px-4 py-3 text-left transition-colors "+(brief.capsule===capsule?"border-[#1c1a17] bg-[#1c1a17] text-white":"border-black/20 hover:border-black")}>
                <span className="block font-serif text-xl">{capsule?"A capsule":"A look"}</span><span className="mt-1 block text-xs opacity-75">{capsule?"5–8 pieces · several looks":"3–5 pieces · one look"}</span>
              </button>)}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-[11px] uppercase tracking-[.14em]">The occasion</legend>
            <div className="flex flex-wrap gap-2">{occasionOptions.map(([value,label])=><button key={value} type="button" aria-pressed={brief.occasion===value} className={option+(brief.occasion===value?chosen:"")} onClick={()=>setBrief(b=>({...b,occasion:value}))}>{label}</button>)}</div>
          </fieldset>
          <div className="flex items-center justify-between gap-4 border-y border-black/15 py-3">
            <label htmlFor="edit-budget" className="min-w-0"><span className="block text-[11px] uppercase tracking-[.14em]">Budget ceiling</span><span className="mt-1 block text-xs text-black/60">Your limit, never a target.</span></label>
            <div className="flex shrink-0 items-center gap-1 border-b border-black/40"><span className="text-sm">$</span><input id="edit-budget" aria-label="Budget ceiling in US dollars" className="w-[112px] min-h-11 bg-transparent text-right font-serif text-2xl tabular-nums outline-offset-2" type="number" required min={1} max={100000} step={1} value={brief.budget||""} onChange={e=>setBrief(b=>({...b,budget:Number(e.target.value)}))}/><span className="text-[10px]">USD</span></div>
          </div>
          <details className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 border-b border-black/15 pb-2 [&::-webkit-details-marker]:hidden"><span><span className="block text-sm">Refine your taste</span><span className="mt-1 block text-xs text-black/60">{selectedLabel("direction")} · {selectedLabel("fit")} · {selectedLabel("palette")} · {brief.minimum} pieces</span></span><span aria-hidden className="text-xl group-open:rotate-45">+</span></summary>
            <div className="space-y-4 py-4">
              {fields.slice(1).map(([key,label,options])=><fieldset key={key}><legend className="mb-2 text-[11px] uppercase tracking-[.14em]">{label}</legend><div className="flex flex-wrap gap-2">{options.map(([value,name])=><button key={value} type="button" aria-pressed={brief[key]===value} className={option+" flex items-center gap-2"+(brief[key]===value?chosen:"")} onClick={()=>setBrief(b=>({...b,[key]:value}))}>{key==="palette"&&<span aria-hidden className="h-4 w-4 rounded-full border border-black/10" style={{background:paletteColors[value]}}/>}{name}</button>)}</div></fieldset>)}
              <fieldset><legend className="mb-2 text-[11px] uppercase tracking-[.14em]">Minimum pieces</legend><div className="flex flex-wrap gap-2">{(brief.capsule?[5,6,7,8]:[3,4,5]).map(n=><button key={n} type="button" aria-pressed={brief.minimum===n} className={option+(brief.minimum===n?chosen:"")} onClick={()=>setBrief(b=>({...b,minimum:n}))}>{n}</button>)}</div></fieldset>
              <div className="border-t border-black/15 pt-3">
                <div className="flex min-h-11 items-center justify-between gap-3">
                  <label htmlFor="taste-memory" className="text-sm font-medium">Remember my taste</label>
                  <button id="taste-memory" type="button" role="switch" aria-label="Remember my taste" aria-checked={taste.enabled} onClick={()=>updateTaste(emptyTaste(!taste.enabled),taste.enabled?"Taste memory turned off and cleared.":"Taste memory enabled.")} className={"relative h-7 w-12 shrink-0 rounded-full border transition-colors "+(taste.enabled?"border-[#1c1a17] bg-[#1c1a17]":"border-black/30 bg-transparent")}><span aria-hidden className={"absolute top-1 h-[18px] w-[18px] rounded-full transition-all "+(taste.enabled?"left-[25px] bg-white":"left-1 bg-black/40")}/></button>
                </div>
                <p className="text-xs leading-relaxed text-black/65">{taste.enabled?"Keeps, passes and saved looks inform future edits on this device. Your brief always comes first.":"No choices are remembered or used to personalize future edits."}</p>
                {taste.enabled&&taste.events.length>0&&<button type="button" onClick={()=>updateTaste(emptyTaste(),"Taste memory cleared.")} className="min-h-11 text-xs underline underline-offset-4">Clear taste memory</button>}
                {tasteNotice&&<p role="status" className="mt-1 text-xs text-[#B03236]">{tasteNotice}</p>}
              </div>
            </div>
          </details>
          <button className={primary+" flex w-full items-center justify-between !px-5"}>Compose my edit <span aria-hidden>→</span></button>
          <p className="text-xs text-black/60">Free to explore. Prices exclude tax, delivery and fit adjustments.</p>
          {submitted&&<button type="button" className="min-h-11 text-sm underline underline-offset-4" onClick={()=>setBriefOpen(false)}>Return to my edit</button>}
        </form>
      </div>
    </div>:<div ref={resultPanel} className="scroll-mt-24">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-black/15 pb-4">
        <div><h1 className="font-serif text-4xl md:text-5xl">Your Edit.</h1><p className="mt-1 text-xs text-black/65">{format} · {submitted?.occasion==="arrival"?"Arrival / tunnel":submitted?.occasion} · {submitted?money(submitted.budget):""} ceiling</p></div>
        <button type="button" className={secondary} onClick={()=>setBriefOpen(true)}>Edit brief</button>
      </div>
      {!edit?<div role="status" className="border-y border-black/15 py-10"><h2 className="font-serif text-3xl">No complete edit found.</h2><p className="mt-3 text-sm">Try a smaller minimum, an open palette or a different direction. We will not exceed your budget or invent pieces.</p><button className={primary+" mt-5"} onClick={()=>setBriefOpen(true)}>Refine your brief</button></div>:submitted&&<>
        <div className="flex flex-wrap items-end justify-between gap-3 pb-4">
          <div><p className="text-xs uppercase tracking-[.16em]">{edit.pieces.length} pieces</p><h2 className="mt-1 font-serif text-4xl">{money(edit.total)}</h2><p className="mt-1 text-xs text-black/65">{money(submitted.budget-edit.total)} under your ceiling</p></div>
          <button disabled={dirty} className={secondary} onClick={refine}>Explore another edit →</button>
        </div>
        {dirty&&<p className="mb-3 text-sm text-[#B03236]" role="status">Your brief changed. Compose again before saving or requesting this edit.</p>}
        {submitted.capsule&&<div className="mb-4 flex flex-wrap gap-2" aria-label="Capsule outfit variations">{edit.looks.slice(0,8).map((_,i)=><button className={option+(lookIndex===i?chosen:"")} key={i} aria-pressed={lookIndex===i} onClick={()=>setLookIndex(i)}>Look {i+1}</button>)}</div>}
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:gap-x-5">
          {visiblePieces.map(p=><article key={keyOf(p)} className="min-w-0">
            <Link href={p.href} className="block overflow-hidden bg-[#ede9e1]">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={p.image} alt={p.name+" in "+p.color+(p.presentation==="styled"?", shown styled":"")} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 32vw, 48vw" className={p.presentation==="footwear"?"object-contain scale-[1.27]":"object-contain"} />
                {p.presentation==="styled"&&<span className="absolute bottom-2 left-2 bg-[#faf8f4] px-2 py-1 text-[9px] uppercase tracking-wider">Shown styled</span>}
              </div>
            </Link>
            <div className="mt-3 flex flex-wrap items-start justify-between gap-1"><Link href={p.href} className="font-serif text-lg leading-tight hover:underline md:text-xl">{p.name}</Link><span className="text-sm tabular-nums">{money(p.price)}</span></div>
            <p className="mt-1 text-xs text-black/65">{p.color} · {p.status==="order"?"Orderable":"On enquiry"}</p>
            <div className="mt-2 flex items-center gap-4 border-t border-black/10">
              <button disabled={dirty} aria-pressed={locks.includes(keyOf(p))} aria-label={(locks.includes(keyOf(p))?"Release ":"Keep ")+p.name} className="min-h-11 text-xs font-medium text-[#B03236]" onClick={()=>keepPiece(p)}>{locks.includes(keyOf(p))?"✓ Kept":"♡ Keep"}</button>
              {taste.enabled&&<button disabled={dirty} aria-pressed={tasteVote(taste,p,submitted)==="pass"} aria-label={"Less like "+p.name+" in "+p.color} className="min-h-11 text-xs text-black/65 hover:underline" onClick={()=>passPiece(p)}>{tasteVote(taste,p,submitted)==="pass"?"Passed":"Pass"}</button>}
            </div>
          </article>)}
        </div>
        {submitted.capsule&&<details className="my-5 border-y border-black/15">
          <summary className="cursor-pointer py-4 font-serif text-xl">All {edit.pieces.length} capsule pieces</summary>
          {edit.pieces.map(p=><div key={keyOf(p)} className="flex items-center gap-3 border-t border-black/10 py-2">
            <div className="relative h-16 w-14 shrink-0 bg-[#ede9e1]"><Image src={p.image} alt="" fill sizes="56px" className="object-contain"/></div>
            <div className="min-w-0 flex-1"><Link href={p.href} className="text-sm hover:underline">{p.name}</Link><p className="text-xs text-black/65">{p.color}</p></div><span className="text-xs">{money(p.price)}</span>
            <button disabled={dirty} aria-pressed={locks.includes(keyOf(p))} className="min-h-11 text-xs text-[#B03236]" onClick={()=>keepPiece(p)}>{locks.includes(keyOf(p))?"Kept":"Keep"}</button>
            {taste.enabled&&<button disabled={dirty} aria-pressed={tasteVote(taste,p,submitted)==="pass"} className="min-h-11 text-xs" onClick={()=>passPiece(p)}>{tasteVote(taste,p,submitted)==="pass"?"Passed":"Pass"}</button>}
          </div>)}
        </details>}
        <div className="mt-5 border-t border-black/15 pt-5">
          <p className="text-xs leading-relaxed text-black/65">Photographs marked “Shown styled” illustrate the named piece only; other garments pictured are not included.</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            <button disabled={dirty} className={secondary} onClick={save}>Save to My Closet</button>
            <button disabled={dirty} className={secondary} onClick={copy}>Share this edit</button>
            {!dirty&&<Link href={inquiry} className={primary+" text-center"}>Request this edit</Link>}
          </div>
          <button disabled={dirty} onClick={challenge} className="mt-2 min-h-11 text-sm underline underline-offset-4">Share the styling brief with a friend</button>
          <p className="text-xs text-black/65">Client Services confirms fit, availability, final price and delivery before payment.</p>
          {(message||closet.warning)&&<p role="status" className="mt-3 text-sm text-[#B03236]">{closet.warning||message}</p>}
        </div>
      </>}
    </div>}
  </section>;
}

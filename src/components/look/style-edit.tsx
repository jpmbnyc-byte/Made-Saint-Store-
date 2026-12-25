"use client";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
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
const control="min-h-12 min-w-0 w-full border border-[#1c1a17]/25 bg-transparent px-3 text-base";
const secondary="min-h-11 border border-[#1c1a17]/30 px-4 py-2 text-sm hover:border-[#B03236]";
const primary="min-h-12 bg-[#1c1a17] px-5 py-3 text-sm text-white hover:bg-[#B03236] disabled:opacity-40";
export function StyleEdit({catalogue}:{catalogue:Candidate[]}) {
  const [brief,setBrief]=useState<Brief>(initial);
  const [submitted,setSubmitted]=useState<Brief|null>(null);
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
    if(submitted && window.matchMedia("(max-width: 1023px)").matches){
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
  const sample=useMemo(()=>curate(catalogue,initial)[0]?.pieces??[],[catalogue]);
  const edit=results[active];
  const displayed = edit?.looks[lookIndex] ?? edit?.looks[0] ?? [];
  const dirty=submitted!==null && JSON.stringify(submitted)!==JSON.stringify(brief);
  function generate(e:FormEvent) {
    e.preventDefault();
    rankSnapshot.current=JSON.stringify([[],taste]);
    setSubmitted({...brief});setResults(curate(catalogue,brief,[],taste));setActive(0);setLocks([]);setLookIndex(0);setMessage("");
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
  return <section className="mx-auto max-w-[1340px] px-5 py-8 text-[#1c1a17] md:px-10 md:py-10">
    <div className="flex items-center justify-between border-b border-black/15 pb-4">
      <span className="text-xs uppercase tracking-[.2em]">Private styling</span>
      <Link href="/look" className="text-xs underline underline-offset-4">Manual builder</Link>
    </div>
    <div className="grid gap-8 pt-8 lg:grid-cols-[minmax(340px,440px)_minmax(0,1fr)] lg:gap-14">
      <div>
        <h1 className="font-serif text-5xl tracking-tight md:text-6xl">The Edit.</h1>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-black/70">Set the brief. Discover what belongs together.</p>
        <form className="mt-7 grid grid-cols-2 gap-x-3 gap-y-4" onSubmit={generate}>
          <label className="grid min-w-0 gap-2 text-xs uppercase tracking-wider">Budget ceiling · USD<input className={control} type="number" required min={1} max={100000} step={1} value={brief.budget||""} onChange={e=>setBrief({...brief,budget:Number(e.target.value)})}/></label>
          {fields.map(([key,label,options])=><label key={key} className="grid min-w-0 gap-2 text-xs uppercase tracking-wider">{label}<select className={control} value={brief[key]} onChange={e=>setBrief(b=>({...b,[key]:e.target.value}))}>{options.map(([value,name])=><option key={value} value={value}>{name}</option>)}</select></label>)}
          <label className="grid min-w-0 gap-2 text-xs uppercase tracking-wider">Minimum pieces<select className={control} value={brief.minimum} onChange={e=>setBrief({...brief,minimum:Number(e.target.value)})}>{(brief.capsule?[5,6,7,8]:[3,4,5]).map(n=><option value={n} key={n}>{n} pieces</option>)}</select></label>
          <fieldset className="col-span-2 grid gap-2"><legend className="mb-2 text-xs uppercase tracking-wider">Selection</legend>
            <div className="grid grid-cols-2 gap-2">{(["single","capsule"] as const).map(key=><button key={key} type="button" aria-pressed={brief[key]} onClick={()=>setBrief(b=>({...b,[key]:!b[key],minimum:key==="capsule"?(b.capsule?Math.min(5,b.minimum):Math.max(5,b.minimum)):b.minimum}))} className={secondary+(brief[key]?" border-[#B03236] text-[#B03236]":"")}>{key==="single"?"Single look":"Capsule"}</button>)}</div>
          </fieldset>
          <button className={primary+" col-span-2 w-full"} disabled={!brief.single&&!brief.capsule}>Compose my edit</button>
          <p className="col-span-2 text-xs leading-relaxed text-black/65">Free to explore. Your budget is a ceiling, not a spending target. Listed prices exclude any tax, delivery or fit adjustments.</p>
          <div className="col-span-2 border-t border-black/15 pt-3">
            <div className="flex min-h-11 items-center justify-between gap-3">
              <label htmlFor="taste-memory" className="text-sm font-medium">Remember my taste</label>
              <button id="taste-memory" type="button" role="switch" aria-label="Remember my taste" aria-checked={taste.enabled} onClick={()=>updateTaste(emptyTaste(!taste.enabled),taste.enabled?"Taste memory turned off and cleared.":"Taste memory enabled.")} className={"relative h-7 w-12 shrink-0 rounded-full border transition-colors "+(taste.enabled?"border-[#1c1a17] bg-[#1c1a17]":"border-black/30 bg-transparent")}><span aria-hidden className={"absolute top-1 h-[18px] w-[18px] rounded-full transition-all "+(taste.enabled?"left-[25px] bg-white":"left-1 bg-black/40")}/></button>
            </div>
            <p className="text-xs leading-relaxed text-black/65">{taste.enabled?"Keeps, passes and saved looks inform future edits on this device. Your brief always comes first.":"No choices are remembered or used to personalize future edits."}</p>
            {taste.enabled&&taste.events.length>0&&<button type="button" onClick={()=>updateTaste(emptyTaste(),"Taste memory cleared.")} className="min-h-11 text-xs underline underline-offset-4">Clear taste memory</button>}
            {tasteNotice&&<p role="status" className="mt-1 text-xs text-[#B03236]">{tasteNotice}</p>}
          </div>
        </form>
      </div>
      <div ref={resultPanel} className="min-w-0 scroll-mt-28">
      {!submitted?<div className="flex min-h-[280px] flex-col items-center justify-center border border-black/10 bg-[#ebe4d9] p-4 text-center md:min-h-[380px] md:p-7">
        <div className="grid w-full max-w-xl grid-cols-3 gap-2">
          {(["top","bottom","shoe"] as const).map(role=>{const p=sample.find(p=>p.role===role)??catalogue.find(p=>p.role===role);return <div key={role} className="relative aspect-[3/4] bg-[#e7dfd3]">{p&&<Image src={p.image} alt={p.name+" in "+p.color} fill sizes="(min-width: 1024px) 22vw, 30vw" className="object-contain mix-blend-multiply"/>}</div>;})}
        </div><p className="mt-5 font-serif text-xl md:text-2xl">Your brief, interpreted by the house.</p>
      </div>:!edit?<div role="status" className="border-y border-black/15 py-10"><h2 className="font-serif text-3xl">No complete edit found.</h2><p className="mt-3 text-sm">Try a smaller minimum, an open palette or a different direction. We will not exceed your budget or invent pieces.</p></div>:<>
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-black/15 pb-4">
          <div><p className="text-xs uppercase tracking-[.16em]">{format} · {edit.pieces.length} pieces</p><h2 className="mt-2 font-serif text-4xl">{money(edit.total)}</h2><p className="mt-1 text-sm text-black/65">{money(submitted.budget-edit.total)} under your ceiling</p></div>
          <button disabled={dirty} className={secondary} onClick={refine}>Explore another edit</button>
        </div>
        {dirty&&<p className="mt-3 text-sm text-[#B03236]" role="status">Your brief changed. Compose again before saving or requesting this edit.</p>}
        {submitted.capsule&&<div className="mt-4 flex flex-wrap gap-2" aria-label="Capsule outfit variations">{edit.looks.slice(0,8).map((_,i)=><button className={secondary+(lookIndex===i?" border-[#B03236] text-[#B03236]":"")} key={i} aria-pressed={lookIndex===i} onClick={()=>setLookIndex(i)}>Look {i+1}</button>)}</div>}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {(submitted.capsule?displayed:edit.pieces).map(p=><div key={keyOf(p)} className="relative aspect-[3/4] bg-[#ebe4d9]"><Image src={p.image} alt={p.name+" in "+p.color} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-contain mix-blend-multiply p-2"/></div>)}
        </div>
        <div className="mt-5 border-y border-black/15">
          <div className="flex items-center justify-between py-3"><h3 className="font-serif text-xl">The pull list</h3><span className="text-xs text-black/65">Keep favorites · pass on others</span></div>
          {edit.pieces.map(p=><div key={keyOf(p)} className="flex items-center gap-3 border-t border-black/10 py-3">
            <div className="relative h-16 w-14 shrink-0 bg-[#ebe4d9]"><Image src={p.image} alt="" fill sizes="56px" className="object-contain mix-blend-multiply"/></div>
            <div className="min-w-0 flex-1"><Link href={p.href} className="font-serif text-lg leading-tight hover:underline">{p.name}</Link><p className="text-xs text-black/65">{p.color} · {p.status==="order"?"Orderable":"On enquiry"}</p></div>
            <span className="text-xs tabular-nums">{money(p.price)}</span>
            <div className="flex shrink-0 flex-col items-end">
              <button disabled={dirty} aria-pressed={locks.includes(keyOf(p))} aria-label={(locks.includes(keyOf(p))?"Release ":"Keep ")+p.name} className="min-h-11 min-w-12 text-right text-xs font-medium text-[#B03236]" onClick={()=>keepPiece(p)}>{locks.includes(keyOf(p))?"Kept":"Keep"}</button>
              {taste.enabled&&<button disabled={dirty} aria-pressed={tasteVote(taste,p,submitted)==="pass"} aria-label={"Less like "+p.name+" in "+p.color} className="min-h-11 text-right text-xs text-black/65 underline-offset-2 hover:underline" onClick={()=>passPiece(p)}>{tasteVote(taste,p,submitted)==="pass"?"Passed":"Pass"}</button>}
            </div>
          </div>)}
        </div>
        <p className="mt-4 text-sm text-black/70">Selected for {submitted.occasion==="arrival"?"arrival dressing":submitted.occasion}. Color and silhouette are ranked against your brief. {taste.enabled&&taste.events.length>0?"Your remembered taste gently informs the next composition. ":""} {submitted.capsule?"The same pieces carry across multiple complete looks.":"Every edit includes a top, bottom and footwear."}</p>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          <button disabled={dirty} className={secondary} onClick={save}>Save to My Closet</button>
          <button disabled={dirty} className={secondary} onClick={copy}>Share this edit</button>
          {!dirty&&<Link href={inquiry} className={primary+" text-center sm:col-span-2"}>Request this edit</Link>}
        </div>
        <button disabled={dirty} onClick={challenge} className="mt-3 min-h-11 text-sm underline underline-offset-4">Share the styling brief with a friend</button>
        <p className="mt-2 text-xs text-black/65">Client Services confirms fit, availability, final price and delivery before payment.</p>
        {(message||closet.warning)&&<p role="status" className="mt-3 text-sm text-[#B03236]">{closet.warning||message}</p>}
      </>}
      </div>
    </div>
  </section>;
}

import assert from "node:assert/strict";
import test from "node:test";
import { curate, keyOf, type Brief, type Candidate, type Role } from "@/lib/style-edit";
import { emptyTaste, readTaste, recordTaste, rememberEdit, tasteAffinity, tasteVote, undoTaste } from "@/lib/style-taste";

const make=(id:string,role:Role,price=100):Candidate=>({id,name:id,color:"Carbon",role,price,image:"/real.webp",href:"/collection/"+id,status:"enquiry",styles:["minimal"],fit:"balanced",occasions:["everyday"],tones:["dark"]});
const brief:Brief={budget:500,occasion:"everyday",direction:"minimal",fit:"balanced",palette:"dark",minimum:3,single:true,capsule:false};
const a=make("a","top"), b=make("b","top"), c=make("c","bottom"), d=make("d","shoe");
const catalogue=[a,b,c,d];
test("keeping a deliberate alternative changes the next recommendation",()=>{
  const baseline=curate(catalogue,brief)[0].pieces[0];
  const alternative=baseline.id===a.id?b:a;
  const learned=recordTaste(emptyTaste(),alternative,brief,"keep");
  assert.equal(curate(catalogue,brief,[],learned)[0].pieces[0].id,alternative.id);
  assert.ok(tasteAffinity(learned,alternative,brief)>tasteAffinity(learned,baseline,brief));
});
test("negative feedback replaces a keep, and undo removes it",()=>{
  const kept=recordTaste(emptyTaste(),a,brief,"keep");
  const passed=recordTaste(kept,a,brief,"pass");
  assert.equal(passed.events.length,1);
  assert.equal(tasteVote(passed,a,brief),"pass");
  assert.ok(tasteAffinity(passed,a,brief)<tasteAffinity(passed,b,brief));
  assert.equal(curate(catalogue,brief,[],passed)[0].pieces[0].id,b.id);
  assert.equal(undoTaste(passed,a,brief,"pass").events.length,0);
});
test("feedback generalizes gently, but is weaker across different contexts",()=>{
  const learned=recordTaste(emptyTaste(),a,brief,"keep");
  const similar={...a,id:"similar"}; const different={...a,id:"different",styles:["sport"] as Candidate["styles"],fit:"structured" as const,tones:["blue"] as Candidate["tones"]};
  assert.ok(tasteAffinity(learned,similar,brief)>tasteAffinity(learned,different,brief));
  assert.ok(tasteAffinity(learned,a,{occasion:"travel",direction:"sport"})<tasteAffinity(learned,a,brief));
});
test("saved edits and kept votes are deduplicated; storage is bounded and excludes budget",()=>{
  let p=rememberEdit(emptyTaste(),catalogue,brief);
  p=rememberEdit(p,catalogue,brief);
  assert.equal(p.events.length,catalogue.length);
  p=recordTaste(p,a,brief,"keep");
  assert.deepEqual(recordTaste(p,a,brief,"keep"),p);
  for(let i=0;i<140;i++)p=recordTaste(p,make("new-"+i,"top"),brief,"keep");
  assert.equal(p.events.length,120);
  const raw=JSON.stringify(p);
  assert.ok(!raw.includes("budget")&&!raw.includes("price"));
  assert.deepEqual(readTaste(raw),p);
  assert.deepEqual(readTaste("{not valid"),emptyTaste());
  assert.deepEqual(readTaste(JSON.stringify({version:1,enabled:true,events:[null,{role:"bogus"}]})),emptyTaste());
});
test("opting out or resetting restores unbiased ranking and hard limits always hold",()=>{
  const expensive=make("expensive","top",800);
  const profile=recordTaste(emptyTaste(),expensive,brief,"keep");
  assert.ok(curate([...catalogue,expensive],brief,[],profile).every(e=>e.total<=brief.budget&&!e.pieces.some(p=>p.id===expensive.id)));
  assert.equal(curate(catalogue,brief,[keyOf(b)],profile)[0].pieces[0].id,b.id);
  assert.equal(tasteAffinity(emptyTaste(false),a,brief),0);
  assert.deepEqual(recordTaste(emptyTaste(false),a,brief,"keep"),emptyTaste(false));
  assert.deepEqual(curate(catalogue,brief,[],emptyTaste(false)),curate(catalogue,brief));
});

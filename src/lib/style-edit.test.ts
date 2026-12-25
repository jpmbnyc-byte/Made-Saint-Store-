import assert from "node:assert/strict";
import test from "node:test";
import { curate, keyOf, totalFor, type Brief, type Candidate, type Role } from "@/lib/style-edit";
const make=(id:string,role:Role,price:number):Candidate=>({id,name:id,color:"Carbon",role,price,image:"/real.webp",href:"/collection/"+id,status:"enquiry",styles:["minimal"],fit:"balanced",occasions:["everyday"],tones:["dark"]});
const catalog=[make("shirt","top",150),make("knit","top",290),make("trouser","bottom",350),make("jeans","bottom",250),make("runner","shoe",450),make("jacket","layer",500),make("cap","accessory",100)];
const brief:Brief={budget:1200,occasion:"everyday",direction:"minimal",fit:"balanced",palette:"dark",minimum:3,single:true,capsule:false};
test("complete, budget-safe, reproducible",()=>{
  const a=curate(catalog,brief);assert.ok(a.length);assert.deepEqual(a,curate(catalog,brief));
  for(const e of a){assert.equal(e.pieces.length,3);assert.ok(e.total<=brief.budget);assert.equal(e.total,totalFor(e.pieces));assert.equal(new Set(e.pieces.map(p=>p.id)).size,3);}
});
test("capsule has reusable complete outfits and unique pieces",()=>{
 const [e]=curate(catalog,{...brief,capsule:true,minimum:5,budget:1700});assert.ok(e);assert.equal(e.pieces.length,5);assert.ok(e.looks.length>=2);assert.equal(e.total,1490);
});
test("infeasible requests are not over budget or padded",()=>{
 assert.deepEqual(curate(catalog,{...brief,budget:500}),[]);assert.deepEqual(curate(catalog,{...brief,minimum:6}),[]);assert.deepEqual(curate(catalog,{...brief,single:false}),[]);
});
test("locked piece is retained, impossible lock fails",()=>{
 const lock=keyOf(catalog[1]); const results=curate(catalog,brief,[lock]);assert.ok(results.length);assert.ok(results.every(e=>e.pieces.some(p=>keyOf(p)===lock)));assert.deepEqual(curate(catalog,brief,["missing"]),[]);
});

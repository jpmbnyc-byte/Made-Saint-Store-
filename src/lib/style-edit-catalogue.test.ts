import assert from "node:assert/strict";
import test from "node:test";
import { stylingCatalogue } from "@/lib/style-edit-catalogue";
import { curate, type Brief } from "@/lib/style-edit";
import { houseProductById } from "@/lib/house-catalogue";
test("the edit only includes real priced catalogue variants",()=>{
  const catalogue=stylingCatalogue();
  assert.ok(catalogue.length>0);
  for (const c of catalogue) {
    const p=houseProductById(c.id);
    assert.ok(p);
    assert.ok(p.colors.includes(c.color));
    assert.equal(p.priceUsd,c.price);
    assert.notEqual(p.status,"development");
  }
  const brief: Brief={budget:5000,occasion:"arrival",direction:"minimal",fit:"balanced",palette:"open",minimum:5,single:true,capsule:true};
  const edit=curate(catalogue,brief)[0];
  assert.ok(edit,"An open-palette capsule should be composeable from the house");
  assert.ok(edit.total<=brief.budget);
  assert.ok(edit.looks.length>=2);
});

test("real catalogue feedback changes the next edit without exceeding the brief", async()=>{
  const {emptyTaste,recordTaste,tasteAffinity}=await import("@/lib/style-taste");
  const catalogue=stylingCatalogue();
  const brief:Brief={budget:2000,occasion:"arrival",direction:"minimal",fit:"balanced",palette:"earth",minimum:3,single:true,capsule:false};
  const baseline=curate(catalogue,brief)[0];
  assert.ok(baseline);
  const item=baseline.pieces.find(p=>p.role==="top")!;
  const taste=recordTaste(emptyTaste(),item,brief,"pass");
  const next=curate(catalogue,brief,[],taste)[0];
  assert.ok(next);
  assert.ok(tasteAffinity(taste,item,brief)<0);
  assert.ok(!next.pieces.some(p=>p.id===item.id&&p.color===item.color));
  assert.ok(next.total<=brief.budget);
  assert.deepEqual(curate(catalogue,brief,[],emptyTaste(false)),curate(catalogue,brief));
});

test("editorial rack uses only reviewed images and shows trousers in their exact colour",()=>{
  const catalogue=stylingCatalogue();
  assert.equal(catalogue.length,49);
  assert.ok(catalogue.every(c=>c.presentation && !/\/(?:garments|cutouts)\//.test(c.image)));
  assert.equal(catalogue.find(c=>c.id==="column-trouser"&&c.color==="Forest")?.image,"/looks/set12/ivory-forest.webp");
  assert.equal(catalogue.find(c=>c.id==="column-trouser"&&c.color==="Forest")?.presentation,"styled");
  assert.ok(!catalogue.some(c=>c.id==="black-crushed-nylon-trouser"));
  assert.ok(catalogue.filter(c=>c.role==="bottom").every(c=>c.presentation!=="footwear"));
});

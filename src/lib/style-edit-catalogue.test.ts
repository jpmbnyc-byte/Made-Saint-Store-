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

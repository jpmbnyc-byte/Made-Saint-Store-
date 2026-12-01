import assert from "node:assert/strict";
import test from "node:test";
import {existsSync} from "node:fs";
import path from "node:path";
import {HOUSE_PRODUCTS,houseViews,productEnquiryHref,houseProduct} from "./house-catalogue.ts";
test("house product ids are unique and every listed image exists",()=>{assert.equal(new Set(HOUSE_PRODUCTS.map(p=>p.id)).size,HOUSE_PRODUCTS.length);for(const p of HOUSE_PRODUCTS)for(const v of houseViews(p))assert.ok(existsSync(path.join(process.cwd(),"public",v.src)),v.src);});
test("product handoff preserves fit and colour",()=>{const p=houseProduct("saint-fold-trouser")!;const q=new URL(productEnquiryHref(p,"Ink","US 34"),"https://example.com");assert.equal(q.searchParams.get("house"),p.id);assert.equal(q.searchParams.get("color"),"Ink");assert.equal(q.searchParams.get("size"),"US 34");});

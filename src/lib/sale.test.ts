import assert from "node:assert/strict";
import test from "node:test";
import { isSaleActive, offerPrice } from "./sale";

test("no hay promoción: se cobra el precio de lista", () => {
  assert.equal(isSaleActive(), false);
  assert.equal(offerPrice(1095), 1095);
  assert.equal(offerPrice(320), 320);
  assert.equal(offerPrice(0), 0);
  assert.equal(offerPrice(-20), -20);
});

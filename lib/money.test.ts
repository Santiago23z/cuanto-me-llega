import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseMontoUSD,
  formatMontoUSD,
  formatPorcentaje,
  formatUSDConDecimales,
  formatCOP,
  formatRangoCOP,
  formatPerdidaCOP,
  formatTRM,
} from "./money.ts";

test("parseMontoUSD understands plain digits", () => {
  assert.equal(parseMontoUSD("1000"), 1000);
  assert.equal(parseMontoUSD("50"), 50);
});

test("parseMontoUSD understands thousands dot (Colombian style)", () => {
  assert.equal(parseMontoUSD("1.000"), 1000);
  assert.equal(parseMontoUSD("12.500"), 12500);
});

test("parseMontoUSD understands thousands comma + decimal dot (US style)", () => {
  assert.equal(parseMontoUSD("1,000.50"), 1000.5);
  assert.equal(parseMontoUSD("12,500.75"), 12500.75);
});

test("parseMontoUSD handles empty and invalid input", () => {
  assert.equal(parseMontoUSD(""), 0);
  assert.equal(parseMontoUSD("   "), 0);
  assert.equal(parseMontoUSD("abc"), 0);
});

test("parseMontoUSD keeps the negative sign", () => {
  assert.equal(parseMontoUSD("-100"), -100);
});

test("formatMontoUSD formats without trailing zero decimals", () => {
  assert.equal(formatMontoUSD(1000), "1.000");
  assert.equal(formatMontoUSD(1000.5), "1.000,5");
  assert.equal(formatMontoUSD(0), "0");
});

test("formatUSDConDecimales always keeps two decimals", () => {
  assert.equal(formatUSDConDecimales(23.02), "23,02");
  assert.equal(formatUSDConDecimales(1), "1,00");
  assert.equal(formatUSDConDecimales(1000), "1.000,00");
});

test("formatCOP formats thousands with dots and no decimals", () => {
  assert.equal(formatCOP(3424800), "$ 3.424.800");
  assert.equal(formatCOP(0), "$ 0");
});

test("formatCOP keeps the negative sign", () => {
  assert.equal(formatCOP(-5000), "-$ 5.000");
});

test("formatRangoCOP shows both ends with an en dash", () => {
  assert.equal(formatRangoCOP(3288000, 3384000), "$ 3.288.000 – 3.384.000");
});

test("formatPerdidaCOP always shows a minus sign, no $ prefix", () => {
  assert.equal(formatPerdidaCOP(75200), "-75.200");
  assert.equal(formatPerdidaCOP(-75200), "-75.200");
});

test("formatTRM formats with two decimals", () => {
  assert.equal(formatTRM(3459.43), "3.459,43");
  assert.equal(formatTRM(3459), "3.459,00");
});

test("formatPorcentaje shows a clean percentage without float noise", () => {
  assert.equal(formatPorcentaje(0.035), "3,5");
  assert.equal(formatPorcentaje(0.054), "5,4");
  assert.equal(formatPorcentaje(0.02302), "2,302");
  assert.equal(formatPorcentaje(0.01), "1");
  assert.equal(formatPorcentaje(0.012), "1,2");
});

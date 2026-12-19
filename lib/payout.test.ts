import { test } from "node:test";
import assert from "node:assert/strict";
import { calcularPlataforma, calcularTodasLasPlataformas } from "./payout.ts";
import { PLATAFORMAS } from "./fees.ts";

const TRM = 3459.43;
const TOLERANCIA = 1000;

function plataforma(id: string) {
  const config = PLATAFORMAS.find((p) => p.id === id);
  assert.ok(config, `no existe la plataforma ${id}`);
  return config!;
}

function cercaDe(valor: number, esperado: number, tolerancia = TOLERANCIA) {
  assert.ok(
    Math.abs(valor - esperado) <= tolerancia,
    `esperaba ${valor} cerca de ${esperado} (tolerancia ${tolerancia})`
  );
}

// Los 5 ejemplos de 1.000 USD con TRM 3459.43 (ver dia-02-investigacion-comisiones.md)

test("Global66: 1.000 USD llegan a ~3.424.800 COP", () => {
  const resultado = calcularPlataforma(plataforma("global66"), 1000, TRM);
  assert.equal(resultado.esRango, false);
  cercaDe(resultado.montoCOP, 3424800);
});

test("Wise: comisión de 23,02 USD (2,302% del monto) sobre tasa real", () => {
  const resultado = calcularPlataforma(plataforma("wise"), 1000, TRM);
  const esperado = (1000 - 1000 * 0.02302) * TRM;
  assert.equal(resultado.esRango, false);
  cercaDe(resultado.montoCOP, esperado);
});

test("Payoneer: 1.000 USD llegan en un rango de ~3.288.000 a ~3.384.000 COP", () => {
  const resultado = calcularPlataforma(plataforma("payoneer"), 1000, TRM);
  assert.equal(resultado.esRango, true);
  cercaDe(resultado.montoCOPMin, 3288000);
  cercaDe(resultado.montoCOPMax, 3384000);
});

test("PayPal: 1.000 USD llegan a ~3.153.600 COP", () => {
  const resultado = calcularPlataforma(plataforma("paypal"), 1000, TRM);
  assert.equal(resultado.esRango, false);
  cercaDe(resultado.montoCOP, 3153600);
});

test("Giro bancario: rango típico de 15-35 USD + 3-6% de margen", () => {
  const resultado = calcularPlataforma(plataforma("giro"), 1000, TRM);
  const esperadoMin = (1000 - 35) * (1 - 0.06) * TRM;
  const esperadoMax = (1000 - 15) * (1 - 0.03) * TRM;
  assert.equal(resultado.esRango, true);
  cercaDe(resultado.montoCOPMin, esperadoMin);
  cercaDe(resultado.montoCOPMax, esperadoMax);
});

// Mínimo de 1 USD de Payoneer en montos chicos

test("Payoneer cobra el mínimo de 1 USD en montos chicos (50 USD)", () => {
  const resultado = calcularPlataforma(plataforma("payoneer"), 50, TRM);
  const pasoRecepcion = resultado.desglose.find((p) => p.paso === "recepcion");
  assert.ok(pasoRecepcion);
  // 1% de 50 USD serían 0,50 USD, pero el mínimo es 1 USD.
  assert.match(pasoRecepcion!.detalle, /-1,00 USD/);
  const sinMinimo = (50 - 0.5) * (1 - 0.04) * TRM;
  assert.ok(resultado.montoCOPMin < sinMinimo, "debería cobrar más que el 1% sin mínimo");
});

// Montos 0, negativos y vacíos

test("un monto de 0 USD da 0 COP en todas las plataformas", () => {
  const resultados = calcularTodasLasPlataformas(0, TRM);
  for (const resultado of resultados) {
    assert.equal(resultado.montoCOP, 0);
    assert.equal(resultado.montoCOPMin, 0);
    assert.equal(resultado.montoCOPMax, 0);
  }
});

test("un monto negativo se trata como 0, nunca da COP negativos", () => {
  const resultados = calcularTodasLasPlataformas(-500, TRM);
  for (const resultado of resultados) {
    assert.ok(resultado.montoCOP >= 0);
    assert.ok(resultado.montoCOPMin >= 0);
    assert.ok(resultado.montoCOPMax >= 0);
  }
});

// Orden y pérdida frente a la mejor

test("las plataformas quedan ordenadas de más a menos COP, Global66 primero", () => {
  const resultados = calcularTodasLasPlataformas(1000, TRM);
  const orden = resultados.map((r) => r.id);
  assert.deepEqual(orden, ["global66", "wise", "payoneer", "giro", "paypal"]);
});

test("la mejor plataforma tiene pérdida 0 y las demás pierden una cantidad creciente", () => {
  const resultados = calcularTodasLasPlataformas(1000, TRM);
  assert.equal(resultados[0].esLaMejor, true);
  assert.equal(resultados[0].perdidaFrenteAMejor, 0);

  for (let i = 1; i < resultados.length; i++) {
    assert.equal(resultados[i].esLaMejor, false);
    assert.ok(resultados[i].perdidaFrenteAMejor > 0);
    assert.ok(resultados[i].perdidaFrenteAMejor >= resultados[i - 1].perdidaFrenteAMejor);
  }

  cercaDe(resultados[1].perdidaFrenteAMejor, 45042);
});

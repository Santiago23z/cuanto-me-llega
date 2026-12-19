/**
 * Pure money helpers: parsing of user-typed USD amounts and formatting of
 * USD and COP (Colombian pesos) for display. No React, no side effects.
 */

function soloDigitos(raw: string): string {
  return raw.replace(/\D/g, "");
}

/** Adds the thousands separator (".") to a non-negative integer string. */
function conPuntosDeMiles(digitos: string): string {
  return digitos.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/**
 * Parses a user-typed USD amount into a number. Accepts "1000", "1.000"
 * (thousands dot) and "1,000.50" (thousands comma + decimal dot), as well
 * as the Colombian style "1.000,50" (thousands dot + decimal comma).
 *
 * When both "," and "." appear, the last one is treated as the decimal
 * separator. When only one appears, it is treated as a decimal separator
 * only if followed by 1 or 2 digits; otherwise it is thousands.
 * Returns 0 for empty or invalid input.
 */
export function parseMontoUSD(raw: string): number {
  const recortado = raw.trim();
  if (!recortado) return 0;

  const esNegativo = recortado.trim().startsWith("-");
  const limpio = recortado.replace(/[^0-9.,]/g, "");
  if (!limpio) return 0;

  const ultimaComa = limpio.lastIndexOf(",");
  const ultimoPunto = limpio.lastIndexOf(".");

  let separadorDecimal: "," | "." | null = null;
  if (ultimaComa !== -1 && ultimoPunto !== -1) {
    separadorDecimal = ultimaComa > ultimoPunto ? "," : ".";
  } else if (ultimaComa !== -1 || ultimoPunto !== -1) {
    const separador = ultimaComa !== -1 ? "," : ".";
    const posicion = ultimaComa !== -1 ? ultimaComa : ultimoPunto;
    const digitosDespues = limpio.length - posicion - 1;
    if (digitosDespues > 0 && digitosDespues <= 2) {
      separadorDecimal = separador;
    }
  }

  let parteEntera = limpio;
  let parteDecimal = "";
  if (separadorDecimal) {
    const posicion = limpio.lastIndexOf(separadorDecimal);
    parteEntera = limpio.slice(0, posicion);
    parteDecimal = soloDigitos(limpio.slice(posicion + 1));
  }
  parteEntera = soloDigitos(parteEntera);

  if (!parteEntera && !parteDecimal) return 0;

  const valor = parseFloat(`${parteEntera || "0"}.${parteDecimal || "0"}`);
  if (!Number.isFinite(valor)) return 0;
  return esNegativo ? -valor : valor;
}

/**
 * Formats a USD number the way it should look once the user leaves the
 * input: thousands dots, comma decimal, no trailing zero decimals.
 * E.g. 1000 -> "1.000", 1000.5 -> "1.000,5".
 */
export function formatMontoUSD(valor: number): string {
  if (!Number.isFinite(valor)) return "";
  const redondeado = Math.round(valor * 100) / 100;
  const esNegativo = redondeado < 0;
  const abs = Math.abs(redondeado);
  const [entero, decimal] = abs.toFixed(2).split(".");
  const decimalSinCeros = decimal.replace(/0+$/, "");
  const sufijoDecimal = decimalSinCeros ? `,${decimalSinCeros}` : "";
  return `${esNegativo ? "-" : ""}${conPuntosDeMiles(entero)}${sufijoDecimal}`;
}

/**
 * Formats a USD amount always with two decimals, e.g. 23.02 -> "23,02".
 * Used for showing exact fee amounts in the breakdown.
 */
export function formatUSDConDecimales(valor: number): string {
  const redondeado = Math.round(Math.abs(valor) * 100) / 100;
  const [entero, decimal] = redondeado.toFixed(2).split(".");
  return `${conPuntosDeMiles(entero)},${decimal}`;
}

/**
 * Formats an integer amount of pesos as "$ 125.000". Rounds to the
 * nearest peso and keeps the sign if negative.
 */
export function formatCOP(valor: number): string {
  const redondeado = Math.round(valor);
  const signo = redondeado < 0 ? "-" : "";
  const abs = Math.abs(redondeado).toString();
  return `${signo}$ ${conPuntosDeMiles(abs)}`;
}

/** Formats a COP range as "$ 3.288.000 – 3.384.000". */
export function formatRangoCOP(min: number, max: number): string {
  const minRedondeado = Math.round(min).toString();
  const maxRedondeado = Math.round(max).toString();
  return `$ ${conPuntosDeMiles(minRedondeado)} – ${conPuntosDeMiles(maxRedondeado)}`;
}

/** Formats how much a platform loses against the best one, e.g. "-75.200". */
export function formatPerdidaCOP(valor: number): string {
  const redondeado = Math.round(Math.abs(valor)).toString();
  return `-${conPuntosDeMiles(redondeado)}`;
}

/** Formats the TRM (COP per USD) as "3.459,43". */
export function formatTRM(valor: number): string {
  const redondeado = Math.round(valor * 100) / 100;
  const [entero, decimal] = redondeado.toFixed(2).split(".");
  return `${conPuntosDeMiles(entero)},${decimal}`;
}

/** Formats a fraction as a percentage without float noise, e.g. 0.035 -> "3,5". */
export function formatPorcentaje(fraccion: number): string {
  return Number((fraccion * 100).toFixed(4)).toString().replace(".", ",");
}

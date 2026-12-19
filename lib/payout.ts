/**
 * Cálculo puro de cuántos pesos le llegan al freelancer con cada
 * plataforma, a partir de un monto en USD y la TRM del día. Sin React,
 * sin fetch: solo aritmética a partir de la configuración de lib/fees.ts.
 */

import { PLATAFORMAS, type ConfigPlataforma } from "./fees.ts";
import { formatCOP, formatPorcentaje, formatUSDConDecimales } from "./money.ts";

export interface PasoDesglose {
  paso: "recepcion" | "conversion" | "retiro";
  etiqueta: string;
  detalle: string;
}

export interface ResultadoPlataforma {
  id: string;
  nombre: string;
  /** true cuando el resultado es un rango (depende del banco/corredor). */
  esRango: boolean;
  /** Valor representativo (punto medio si es rango) usado para ordenar. */
  montoCOP: number;
  montoCOPMin: number;
  montoCOPMax: number;
  desglose: PasoDesglose[];
  estado: ConfigPlataforma["estado"];
  fuente: string;
  fechaVerificacion: string;
  nota?: string;
}

export interface ResultadoOrdenado extends ResultadoPlataforma {
  esLaMejor: boolean;
  /** Cuánto COP pierde frente a la mejor opción. 0 para la mejor. */
  perdidaFrenteAMejor: number;
}

function calcularRecepcion(montoUSD: number, config: ConfigRecepcionInterna) {
  if (config.tipo === "gratis") {
    return { feeMin: 0, feeMax: 0 };
  }
  if (config.tipo === "porcentaje") {
    const base = montoUSD * config.porcentaje + (config.fijoUSD ?? 0);
    const fee = config.minimoUSD !== undefined ? Math.max(base, config.minimoUSD) : base;
    return { feeMin: fee, feeMax: fee };
  }
  return { feeMin: config.minUSD, feeMax: config.maxUSD };
}

function calcularConversion(config: ConfigConversionInterna) {
  if (config.tipo === "sinCosto") return { factorMin: 1, factorMax: 1 };
  if (config.tipo === "porcentaje") {
    const factor = 1 - config.porcentaje;
    return { factorMin: factor, factorMax: factor };
  }
  return { factorMin: 1 - config.maxPorcentaje, factorMax: 1 - config.minPorcentaje };
}

type ConfigRecepcionInterna = ConfigPlataforma["recepcion"];
type ConfigConversionInterna = ConfigPlataforma["conversion"];

function detalleRecepcion(config: ConfigRecepcionInterna, feeMin: number, feeMax: number): string {
  if (config.tipo === "gratis") return "Gratis, sin comisión reportada.";
  if (config.tipo === "porcentaje") {
    const partes: string[] = [`${formatPorcentaje(config.porcentaje)}%`];
    if (config.fijoUSD) partes.push(`+ ${formatUSDConDecimales(config.fijoUSD)} USD`);
    if (config.minimoUSD) partes.push(`(mínimo ${formatUSDConDecimales(config.minimoUSD)} USD)`);
    return `${partes.join(" ")} → -${formatUSDConDecimales(feeMin)} USD`;
  }
  return `Entre ${formatUSDConDecimales(feeMin)} y ${formatUSDConDecimales(feeMax)} USD, según el banco.`;
}

function detalleConversion(config: ConfigConversionInterna, estado: ConfigPlataforma["estado"]): string {
  if (config.tipo === "sinCosto") return "Tasa real del día, sin margen (aprox.).";
  if (config.tipo === "porcentaje") {
    return `${formatPorcentaje(config.porcentaje)}% sobre el monto convertido${estado === "verificado" ? "" : " (aprox.)"}.`;
  }
  const min = formatPorcentaje(config.minPorcentaje);
  const max = formatPorcentaje(config.maxPorcentaje);
  return `Entre ${min}% y ${max}%, según el banco o corredor que uses.`;
}

function detalleRetiro(config: ConfigPlataforma["retiro"]): string {
  if (config.tipo === "incluido") return "Incluido, sin costo adicional reportado.";
  return `${formatCOP(config.montoCOP)} por retiro.`;
}

/** Calcula cuántos COP le llegan al usar una plataforma para un monto en USD. */
export function calcularPlataforma(
  config: ConfigPlataforma,
  montoUSDBruto: number,
  trm: number
): ResultadoPlataforma {
  const montoUSD = Math.max(montoUSDBruto, 0);

  const { feeMin, feeMax } = calcularRecepcion(montoUSD, config.recepcion);
  const despuesDeRecepcionMin = Math.max(montoUSD - feeMax, 0);
  const despuesDeRecepcionMax = Math.max(montoUSD - feeMin, 0);

  const { factorMin, factorMax } = calcularConversion(config.conversion);
  const antesDeRetiroMin = despuesDeRecepcionMin * factorMin * trm;
  const antesDeRetiroMax = despuesDeRecepcionMax * factorMax * trm;

  const retiroCOP = config.retiro.tipo === "fijoCOP" ? config.retiro.montoCOP : 0;
  const montoCOPMin = Math.max(antesDeRetiroMin - retiroCOP, 0);
  const montoCOPMax = Math.max(antesDeRetiroMax - retiroCOP, 0);

  const esRango = Math.abs(montoCOPMax - montoCOPMin) > 1;
  const montoCOP = esRango ? (montoCOPMin + montoCOPMax) / 2 : montoCOPMin;

  const desglose: PasoDesglose[] = [
    {
      paso: "recepcion",
      etiqueta: "Comisión por recibir el pago",
      detalle: detalleRecepcion(config.recepcion, feeMin, feeMax),
    },
    {
      paso: "conversion",
      etiqueta: "Conversión a pesos",
      detalle: detalleConversion(config.conversion, config.estado),
    },
    {
      paso: "retiro",
      etiqueta: "Retiro a tu cuenta",
      detalle: detalleRetiro(config.retiro),
    },
  ];

  return {
    id: config.id,
    nombre: config.nombre,
    esRango,
    montoCOP,
    montoCOPMin,
    montoCOPMax,
    desglose,
    estado: config.estado,
    fuente: config.fuente,
    fechaVerificacion: config.fechaVerificacion,
    nota: config.nota,
  };
}

/** Calcula y ordena todas las plataformas de más a menos COP recibidos. */
export function calcularTodasLasPlataformas(montoUSD: number, trm: number): ResultadoOrdenado[] {
  const resultados = PLATAFORMAS.map((config) => calcularPlataforma(config, montoUSD, trm));
  const ordenados = [...resultados].sort((a, b) => b.montoCOP - a.montoCOP);
  const mejorMonto = ordenados[0]?.montoCOP ?? 0;

  return ordenados.map((resultado, indice) => ({
    ...resultado,
    esLaMejor: indice === 0,
    perdidaFrenteAMejor: indice === 0 ? 0 : mejorMonto - resultado.montoCOP,
  }));
}

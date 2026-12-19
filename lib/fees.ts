/**
 * Configuración de comisiones de cada plataforma, verificada el 18 y
 * 19-dic-2026 (ver dia-02-investigacion-comisiones.md). No inventar
 * números ni plataformas aquí: cada valor debe venir de una fuente
 * citada en ese archivo.
 */

export type EstadoVerificacion = "verificado" | "aproximado" | "no_verificado";

export type ConfigRecepcion =
  | { tipo: "gratis" }
  | { tipo: "porcentaje"; porcentaje: number; fijoUSD?: number; minimoUSD?: number }
  | { tipo: "fijoRangoUSD"; minUSD: number; maxUSD: number };

export type ConfigConversion =
  | { tipo: "sinCosto" }
  | { tipo: "porcentaje"; porcentaje: number }
  | { tipo: "rango"; minPorcentaje: number; maxPorcentaje: number };

export type ConfigRetiro = { tipo: "incluido" } | { tipo: "fijoCOP"; montoCOP: number };

export interface ConfigPlataforma {
  id: string;
  nombre: string;
  recepcion: ConfigRecepcion;
  conversion: ConfigConversion;
  retiro: ConfigRetiro;
  estado: EstadoVerificacion;
  fuente: string;
  fechaVerificacion: string;
  /** Advertencia adicional sobre qué tan exacto es el cálculo para esta plataforma. */
  nota?: string;
}

export const FECHA_VERIFICACION = "2026-12-19";

export const PLATAFORMAS: ConfigPlataforma[] = [
  {
    id: "global66",
    nombre: "Global66",
    recepcion: { tipo: "gratis" },
    conversion: { tipo: "porcentaje", porcentaje: 0.01 },
    retiro: { tipo: "incluido" },
    estado: "aproximado",
    fuente: "Ayuda oficial de Global66 (recepción gratis por ACH); blog de Global66 (conversión ~1%)",
    fechaVerificacion: FECHA_VERIFICACION,
    nota: "El 1% de conversión solo aparece en su blog, no en la página oficial de tarifas: puede cambiar sin aviso.",
  },
  {
    id: "wise",
    nombre: "Wise",
    recepcion: { tipo: "porcentaje", porcentaje: 0.02302 },
    conversion: { tipo: "sinCosto" },
    retiro: { tipo: "incluido" },
    estado: "aproximado",
    fuente: "wise.com (comisión mostrada: 23,02 USD por enviar 1.000 USD a Bancolombia)",
    fechaVerificacion: FECHA_VERIFICACION,
    nota: "Wise no cobra margen en la tasa, pero la comisión exacta depende del monto que envíes.",
  },
  {
    id: "payoneer",
    nombre: "Payoneer",
    recepcion: { tipo: "porcentaje", porcentaje: 0.01, minimoUSD: 1 },
    conversion: { tipo: "rango", minPorcentaje: 0.012, maxPorcentaje: 0.04 },
    retiro: { tipo: "incluido" },
    estado: "verificado",
    fuente: "payoneer.com/pricing",
    fechaVerificacion: FECHA_VERIFICACION,
    nota: "El % exacto de conversión al retirar depende del banco (corredor) que uses.",
  },
  {
    id: "paypal",
    nombre: "PayPal",
    recepcion: { tipo: "porcentaje", porcentaje: 0.054, fijoUSD: 0.3 },
    conversion: { tipo: "porcentaje", porcentaje: 0.035 },
    retiro: { tipo: "fijoCOP", montoCOP: 3500 },
    estado: "verificado",
    fuente: "paypal.com/co (tarifas de vendedor y de conversión de saldo)",
    fechaVerificacion: FECHA_VERIFICACION,
  },
  {
    id: "giro",
    nombre: "Giro bancario (SWIFT)",
    recepcion: { tipo: "fijoRangoUSD", minUSD: 15, maxUSD: 35 },
    conversion: { tipo: "rango", minPorcentaje: 0.03, maxPorcentaje: 0.06 },
    retiro: { tipo: "incluido" },
    estado: "no_verificado",
    fuente: "Rango típico reportado por usuarios; cada banco fija el suyo",
    fechaVerificacion: FECHA_VERIFICACION,
    nota: "No pudimos verificar un banco específico: la comisión y el margen cambian mucho entre bancos.",
  },
];

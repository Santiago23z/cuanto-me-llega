/**
 * TRM (tasa de cambio oficial COP/USD) del día, desde datos.gov.co. Si la
 * consulta falla o no hay dato, cae a la TRM de respaldo del 18-dic-2026.
 */

import { cacheLife } from "next/cache";

export const TRM_RESPALDO = 3459.43;
export const FECHA_TRM_RESPALDO = "2026-12-18";

const URL_TRM = "https://www.datos.gov.co/resource/32sa-8pi3.json?$order=vigenciadesde%20DESC&$limit=1";

export interface TRMDelDia {
  valor: number;
  fecha: string;
  esRespaldo: boolean;
}

/** Obtiene la TRM más reciente. Se revalida cada pocas horas. */
export async function obtenerTRM(): Promise<TRMDelDia> {
  "use cache";
  cacheLife("hours");

  try {
    const respuesta = await fetch(URL_TRM, { signal: AbortSignal.timeout(5000) });
    if (!respuesta.ok) throw new Error(`respuesta ${respuesta.status}`);

    const datos: Array<{ valor?: string; vigenciadesde?: string }> = await respuesta.json();
    const fila = datos[0];
    const valor = fila?.valor ? parseFloat(fila.valor) : NaN;

    if (!Number.isFinite(valor) || valor <= 0 || !fila?.vigenciadesde) {
      throw new Error("dato de TRM inválido");
    }

    return { valor, fecha: fila.vigenciadesde.slice(0, 10), esRespaldo: false };
  } catch {
    return { valor: TRM_RESPALDO, fecha: FECHA_TRM_RESPALDO, esRespaldo: true };
  }
}

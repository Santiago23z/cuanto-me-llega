"use client";

import { useMemo, useState } from "react";
import InputMontoUSD from "./InputMontoUSD";
import FilaPlataforma from "./FilaPlataforma";
import ComoCalculamos from "./ComoCalculamos";
import { calcularTodasLasPlataformas } from "@/lib/payout";
import { formatCOP, formatTRM } from "@/lib/money";

interface TableroProps {
  trmValor: number;
  trmFecha: string;
  trmEsRespaldo: boolean;
}

const MONTO_INICIAL = 1000;

/** El tablero de casa de cambio: el monto en USD y cuánto te llega con cada plataforma. */
export default function Tablero({ trmValor, trmFecha, trmEsRespaldo }: TableroProps) {
  const [montoUSD, setMontoUSD] = useState(MONTO_INICIAL);
  const [filaAbiertaId, setFilaAbiertaId] = useState<string | null>(null);

  const resultados = useMemo(
    () => calcularTodasLasPlataformas(montoUSD, trmValor),
    [montoUSD, trmValor]
  );
  const mejor = resultados[0];
  const hayMonto = montoUSD > 0;

  return (
    <div className="flex flex-col gap-6">
      <InputMontoUSD
        id="monto-usd"
        label="¿Cuántos dólares te pagan?"
        valorInicial={MONTO_INICIAL}
        onChange={setMontoUSD}
      />

      <p aria-live="polite" className="sr-only">
        {hayMonto && mejor
          ? `La mejor opción es ${mejor.nombre}: te llegan ${formatCOP(mejor.montoCOP)}.`
          : "Escribe un monto en dólares para ver el resultado."}
      </p>

      <section
        aria-label="Tablero de comisiones por plataforma"
        className="fondo-tablero overflow-hidden rounded-lg border border-tablero-borde"
      >
        <header className="flex flex-col gap-1 border-b border-tablero-borde px-4 py-3 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4">
          <span className="text-xs font-semibold tracking-widest text-tablero-texto-tenue uppercase">
            TRM de hoy
          </span>
          <span className="font-digitos cifras-tabulares order-first text-xl text-tablero-ambar-fuerte sm:order-none sm:text-lg">
            $ {formatTRM(trmValor)}
          </span>
          <span className="text-xs text-tablero-texto-tenue">
            {trmEsRespaldo ? `TRM de respaldo del ${trmFecha}` : `vigente desde el ${trmFecha}`}
          </span>
        </header>

        {hayMonto ? (
          <div>
            {resultados.map((resultado) => (
              <FilaPlataforma
                key={resultado.id}
                resultado={resultado}
                abierta={filaAbiertaId === resultado.id}
                onAlternar={() =>
                  setFilaAbiertaId((actual) => (actual === resultado.id ? null : resultado.id))
                }
              />
            ))}
          </div>
        ) : (
          <p className="px-4 py-10 text-center text-sm text-tablero-texto-tenue">
            Escribe cuántos dólares te pagan para ver cuánto te llega con cada plataforma.
          </p>
        )}

        <footer className="border-t border-tablero-borde px-4 py-3 text-xs text-tablero-texto-tenue">
          Fuente de la TRM: Superintendencia Financiera, vía datos.gov.co.
        </footer>
      </section>

      <ComoCalculamos />
    </div>
  );
}

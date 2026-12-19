"use client";

import { formatCOP, formatPerdidaCOP, formatRangoCOP } from "@/lib/money";
import type { ResultadoOrdenado } from "@/lib/payout";

interface FilaPlataformaProps {
  resultado: ResultadoOrdenado;
  abierta: boolean;
  onAlternar: () => void;
}

const ETIQUETAS_ESTADO: Record<ResultadoOrdenado["estado"], string> = {
  verificado: "verificado",
  aproximado: "aprox.",
  no_verificado: "sin verificar",
};

/** Una fila del tablero: el nombre de la plataforma y cuánto le llega al usuario con ella. */
export default function FilaPlataforma({ resultado, abierta, onAlternar }: FilaPlataformaProps) {
  const idPanel = `desglose-${resultado.id}`;
  const monto = resultado.esRango
    ? formatRangoCOP(resultado.montoCOPMin, resultado.montoCOPMax)
    : formatCOP(resultado.montoCOP);

  return (
    <div className="border-b border-tablero-borde last:border-b-0">
      <button
        type="button"
        aria-expanded={abierta}
        aria-controls={idPanel}
        onClick={onAlternar}
        className={
          resultado.esLaMejor
            ? "flex min-h-[56px] w-full items-center justify-between gap-3 bg-tablero-ambar px-4 py-3 text-left text-tablero-fondo"
            : "flex min-h-[56px] w-full items-center justify-between gap-3 bg-tablero-fondo-fila px-4 py-3 text-left text-tablero-texto transition-colors hover:bg-tablero-borde/50"
        }
      >
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="flex items-center gap-2 truncate text-sm font-semibold tracking-wide uppercase sm:text-base">
            {resultado.esLaMejor && (
              <span aria-hidden="true">
                ◀
              </span>
            )}
            {resultado.nombre}
          </span>
          <span
            className={`text-xs ${resultado.esLaMejor ? "text-tablero-texto-en-ambar" : "text-tablero-texto-tenue"}`}
          >
            {resultado.esLaMejor ? (
              "la mejor opción"
            ) : (
              <>
                pierdes{" "}
                <span className="font-digitos cifras-tabulares text-tablero-rojo">
                  {formatPerdidaCOP(resultado.perdidaFrenteAMejor)}
                </span>
              </>
            )}
            {" · "}
            {ETIQUETAS_ESTADO[resultado.estado]}
          </span>
        </span>
        <span className="font-digitos cifras-tabulares shrink-0 text-right text-lg font-medium sm:text-2xl">
          {monto}
        </span>
      </button>
      <div
        id={idPanel}
        role="region"
        aria-label={`Cómo se calcula ${resultado.nombre}`}
        hidden={!abierta}
        className="bg-tablero-fondo px-4 py-4 text-sm text-tablero-texto-tenue"
      >
        <ul className="flex flex-col gap-3">
          {resultado.desglose.map((paso) => (
            <li key={paso.paso} className="flex flex-col">
              <span className="text-tablero-texto">{paso.etiqueta}</span>
              <span>{paso.detalle}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs">
          Fuente: {resultado.fuente}. Verificado el {resultado.fechaVerificacion}.
        </p>
        {resultado.nota && <p className="mt-1 text-xs italic">{resultado.nota}</p>}
      </div>
    </div>
  );
}

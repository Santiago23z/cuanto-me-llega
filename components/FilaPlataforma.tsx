"use client";

import { formatCOP } from "@/lib/money";
import type { ResultadoOrdenado } from "@/lib/payout";

interface FilaPlataformaProps {
  resultado: ResultadoOrdenado;
  /** Nombre de la plataforma con más pesos, para la línea "pierdes X frente a...". */
  nombreMejor: string;
  abierta: boolean;
  onAlternar: () => void;
}

const ETIQUETAS_ESTADO: Record<ResultadoOrdenado["estado"], string> = {
  verificado: "verificado",
  aproximado: "aprox.",
  no_verificado: "sin verificar",
};

/** Una fila del tablero: el nombre de la plataforma y cuánto le llega al usuario con ella. */
export default function FilaPlataforma({
  resultado,
  nombreMejor,
  abierta,
  onAlternar,
}: FilaPlataformaProps) {
  const idPanel = `desglose-${resultado.id}`;
  const montoPrincipal = resultado.esRango
    ? `≈ ${formatCOP(resultado.montoCOP)}`
    : formatCOP(resultado.montoCOP);
  const textoTenueEnFila = resultado.esLaMejor
    ? "text-tablero-texto-en-ambar"
    : "text-tablero-texto-tenue";

  return (
    <div className="border-b border-tablero-borde last:border-b-0">
      <button
        type="button"
        aria-expanded={abierta}
        aria-controls={idPanel}
        onClick={onAlternar}
        className={
          resultado.esLaMejor
            ? "flex w-full flex-col gap-2 bg-tablero-ambar px-4 py-3 text-left text-tablero-fondo sm:min-h-[56px] sm:flex-row sm:items-center sm:justify-between sm:gap-3"
            : "flex w-full flex-col gap-2 bg-tablero-fondo-fila px-4 py-3 text-left text-tablero-texto transition-colors hover:bg-tablero-borde/50 sm:min-h-[56px] sm:flex-row sm:items-center sm:justify-between sm:gap-3"
        }
      >
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="flex items-center gap-2 text-sm font-semibold tracking-wide uppercase sm:text-base">
            {resultado.esLaMejor && <span aria-hidden="true">◀</span>}
            {resultado.nombre}
          </span>
          <span className={`text-xs ${textoTenueEnFila}`}>
            {resultado.esLaMejor ? "la mejor opción" : ETIQUETAS_ESTADO[resultado.estado]}
          </span>
        </span>

        <span className="flex shrink-0 flex-col items-end gap-0.5 text-right">
          <span
            className={`font-digitos cifras-tabulares text-xl font-medium sm:text-2xl lg:text-3xl ${
              resultado.esLaMejor ? "" : "text-tablero-ambar"
            }`}
          >
            {montoPrincipal}
          </span>
          {resultado.esRango && (
            <span className={`text-xs ${textoTenueEnFila}`}>
              entre{" "}
              <span className="font-digitos cifras-tabulares">
                {formatCOP(resultado.montoCOPMin)}
              </span>{" "}
              y{" "}
              <span className="font-digitos cifras-tabulares">
                {formatCOP(resultado.montoCOPMax)}
              </span>
            </span>
          )}
          {!resultado.esLaMejor && (
            <span className="text-xs text-tablero-texto-tenue">
              pierdes{" "}
              <span className="font-digitos cifras-tabulares text-tablero-rojo">
                {formatCOP(resultado.perdidaFrenteAMejor)}
              </span>{" "}
              frente a {nombreMejor}
            </span>
          )}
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

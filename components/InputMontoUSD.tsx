"use client";

import { useState } from "react";
import { formatMontoUSD, parseMontoUSD } from "@/lib/money";

interface InputMontoUSDProps {
  id: string;
  label: string;
  valorInicial: number;
  onChange: (valor: number) => void;
}

/**
 * Input del monto en dólares. Mientras se escribe acepta cualquier
 * mezcla de puntos y comas; el formato bonito (puntos de miles) se
 * aplica al salir del campo.
 */
export default function InputMontoUSD({ id, label, valorInicial, onChange }: InputMontoUSDProps) {
  const [texto, setTexto] = useState(() => formatMontoUSD(valorInicial));

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-tablero-texto-tenue">
        {label}
      </label>
      <div className="flex items-center gap-2 rounded-md border border-tablero-borde bg-tablero-fondo-fila px-4 py-3 focus-within:border-tablero-ambar">
        <span className="font-digitos text-lg text-tablero-texto-tenue" aria-hidden="true">
          US$
        </span>
        <input
          id={id}
          name={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={texto}
          onChange={(evento) => {
            const filtrado = evento.target.value.replace(/[^0-9.,]/g, "");
            setTexto(filtrado);
            onChange(parseMontoUSD(filtrado));
          }}
          onBlur={() => {
            const valor = parseMontoUSD(texto);
            setTexto(formatMontoUSD(valor));
            onChange(valor);
          }}
          onKeyDown={(evento) => {
            if (evento.key === "Enter") evento.currentTarget.blur();
          }}
          placeholder="1.000"
          className="font-digitos cifras-tabulares w-full min-w-0 bg-transparent text-2xl text-tablero-texto outline-none"
        />
      </div>
    </div>
  );
}

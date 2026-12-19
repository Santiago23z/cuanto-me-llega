import { PLATAFORMAS } from "@/lib/fees";

/** Explica el método de cálculo, las fuentes y las advertencias. Sin JS: usa <details> nativo. */
export default function ComoCalculamos() {
  return (
    <details className="rounded-lg border border-tablero-borde bg-tablero-fondo-fila">
      <summary className="cursor-pointer select-none px-4 py-3 text-sm font-semibold text-tablero-texto">
        Cómo calculamos
      </summary>
      <div className="flex flex-col gap-4 px-4 pb-4 text-sm text-tablero-texto-tenue">
        <p>
          Partimos de la TRM (la tasa oficial del dólar en Colombia) y le restamos, en orden, lo
          que cobra cada plataforma por recibir el pago, su comisión o margen al convertir a
          pesos, y lo que cobra al retirar a tu cuenta. Cuando una plataforma no publica un número
          exacto, mostramos un rango o lo marcamos como aproximado.
        </p>
        <p>
          El 4x1000 (GMF) no se descuenta aquí porque no aplica al dinero que entra a tu cuenta,
          solo cuando lo retiras — y ni siquiera ahí, si tienes una cuenta exenta (hasta 350 UVT al
          mes).
        </p>
        <ul className="flex flex-col gap-2">
          {PLATAFORMAS.map((plataforma) => (
            <li key={plataforma.id}>
              <span className="text-tablero-texto">{plataforma.nombre}:</span> {plataforma.fuente}.
              Verificado el {plataforma.fechaVerificacion}.
            </li>
          ))}
        </ul>
        <p className="italic">
          Los valores son aproximados: cada plataforma puede cambiar sus tarifas cuando quiera.
          Verifica siempre en la app antes de cobrar. Esto no es asesoría financiera.
        </p>
      </div>
    </details>
  );
}

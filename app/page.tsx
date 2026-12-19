import Tablero from "@/components/Tablero";
import { obtenerTRM } from "@/lib/trm";

export default async function Home() {
  const trm = await obtenerTRM();

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-8 sm:py-12 lg:max-w-[820px]">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-tablero-texto sm:text-3xl">
          ¿Cuánto me llega?
        </h1>
        <p className="text-sm text-tablero-texto-tenue sm:text-base">
          Escribe cuántos dólares te paga tu cliente y mira cuántos pesos te quedan de verdad con
          cada plataforma, ya descontadas sus comisiones.
        </p>
      </header>
      <Tablero trmValor={trm.valor} trmFecha={trm.fecha} trmEsRespaldo={trm.esRespaldo} />
    </main>
  );
}

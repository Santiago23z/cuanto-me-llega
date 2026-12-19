export default function Footer() {
  return (
    <footer className="mt-auto border-t border-tablero-borde px-4 py-4 text-center text-xs text-tablero-texto-tenue">
      <p>
        Hecho por{" "}
        <a
          href="https://x.com/santizapatadev"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-tablero-texto"
        >
          Santiago Zapata
        </a>
        . Día 2 de 30.{" "}
        <a
          href="https://github.com/Santiago23z/cuanto-me-llega"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-tablero-texto"
        >
          Código
        </a>
      </p>
    </footer>
  );
}

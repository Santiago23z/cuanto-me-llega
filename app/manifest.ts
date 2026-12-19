import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "¿Cuánto me llega? — calculadora para freelancers colombianos",
    short_name: "Cuánto me llega",
    description: "Compara cuántos pesos te llegan con cada plataforma de pago antes de cobrar.",
    start_url: "/",
    display: "standalone",
    background_color: "#0e0b08",
    theme_color: "#16120e",
    lang: "es-CO",
    icons: [
      { src: "/icon-192", sizes: "192x192", type: "image/png" },
      { src: "/icon-512", sizes: "512x512", type: "image/png" },
    ],
  };
}

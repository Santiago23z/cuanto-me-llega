# Day 2/30 — ¿Cuánto me llega?

*Un freelancer colombiano escribe cuántos dólares le paga su cliente y ve cuántos pesos le llegan de verdad con cada plataforma — comisiones ya descontadas.*

## The problem

Colombian freelancers get paid in USD through Global66, Wise, Payoneer, PayPal, or a plain bank wire, and every platform quietly takes a different cut (receiving fee, conversion margin, withdrawal fee) before the money lands as pesos. This app shows, side by side, what actually arrives with each one for the amount you're about to invoice — like the exchange rate boards ("tableros de casas de cambio") in downtown Medellín.

## Features

- Type how many USD you're being paid (defaults to 1.000) and see every platform's payout in COP, sorted from best to worst, the best one highlighted and the rest showing how much less they pay ("-45.200").
- Tap any row to expand its breakdown: receiving fee, conversion margin, withdrawal fee, each with its own number.
- The day's TRM (Colombia's official USD/COP rate) is fetched server-side from [datos.gov.co](https://www.datos.gov.co/resource/32sa-8pi3.json) and cached for a few hours; if the request fails, it falls back to a known value and says so.
- A "Cómo calculamos" (How we calculate) section at the bottom with every source, its verification date, the GMF (4x1000 tax) note, and a short disclaimer.
- Accessible: every row is a real `<button>` with `aria-expanded`, the amount field has a `<label>`, the best result is announced via `aria-live`, focus stays visible, and `prefers-reduced-motion` is respected.

## Design

The visual language is a currency-exchange board, not a generic SaaS card grid: a near-black panel (`#16120e`), amber LED-style digits in tabular figures for every amount, platform names in uppercase, and the best row flipped to a solid amber bar with a "◀" marker — the way the boards on Medellín's Avenida Oriental flag their best rate. Numbers use **DM Mono** for that ticker feel; everything else uses **Instrument Sans**. No cards, no badges, no glow — just rows, a hairline border, and the TRM printed at the top like the board's header line.

## Stack

- Next.js 16 (App Router, Cache Components)
- TypeScript
- Tailwind CSS v4

No extra dependencies were installed — everything runs on what `create-next-app` already provides.

## Running it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Tests

Pure business logic (fee math, TRM fallback, money parsing/formatting) lives in `lib/` with zero React dependency, tested with Node's native test runner:

```bash
npm test
```

Demo: https://cuanto-me-llega.vercel.app

## Fee sources (verified 18 and 19-dic-2026)

| Platform | Receiving | Conversion | Withdrawal | Source |
|---|---|---|---|---|
| Global66 | Free (ACH) | ~1% (approx., blog only) | No reported cost | Global66 help center + blog |
| Wise | — | Modeled as 2,302% (23,02 USD shown for 1.000 USD → Bancolombia) | Included | wise.com |
| Payoneer | 1% (min. 1 USD) | 1,2%–4% depending on the bank | Included | payoneer.com/pricing |
| PayPal | 5,4% + 0,30 USD | 3,5% | 3.500 COP per withdrawal | paypal.com/co |
| Bank wire (SWIFT) | 15–35 USD | 3–6% depending on the bank | — | Typical range, not verified for a specific bank |

The 4x1000 (GMF) tax doesn't apply to money coming in, only when you withdraw it — and not even then if your account is exempt (up to 350 UVT/month).

**Disclaimer:** these are approximate figures; every platform can change its fees at any time. Always check the current fee in the app before invoicing. This is not financial advice.

Built with Claude Code as support.

---

# Día 2/30 — ¿Cuánto me llega?

*Un freelancer colombiano escribe cuántos dólares le paga su cliente y ve cuántos pesos le llegan de verdad con cada plataforma — comisiones ya descontadas.*

## El problema

A los freelancers colombianos les pagan en dólares por Global66, Wise, Payoneer, PayPal o un giro bancario normal, y cada plataforma cobra algo distinto (comisión por recibir, margen al convertir, comisión al retirar) antes de que el dinero llegue en pesos. Esta app muestra, lado a lado, cuánto llega de verdad con cada una para el monto que vas a cobrar — como los tableros de las casas de cambio del centro de Medellín.

## Qué hace

- Escribes cuántos dólares te pagan (por defecto 1.000) y ves el pago en pesos de cada plataforma, ordenadas de más a menos, con la mejor resaltada y el resto mostrando cuánto pierden ("-45.200").
- Tocas cualquier fila para ver el desglose: comisión de recibir, conversión, retiro, cada uno con su número.
- La TRM del día (la tasa oficial del dólar en Colombia) se trae en el servidor desde [datos.gov.co](https://www.datos.gov.co/resource/32sa-8pi3.json) y se guarda en caché por unas horas; si la consulta falla, usa un valor de respaldo y lo avisa.
- Una sección "Cómo calculamos" al final con cada fuente, su fecha de verificación, la nota del GMF (4x1000) y un disclaimer corto.
- Accesible: cada fila es un `<button>` real con `aria-expanded`, el campo del monto tiene su `<label>`, el mejor resultado se anuncia con `aria-live`, el foco queda visible y se respeta `prefers-reduced-motion`.

## Diseño

El lenguaje visual es un tablero de casa de cambio, no una cuadrícula genérica de tarjetas: un panel casi negro (`#16120e`), dígitos ámbar estilo LED con cifras tabulares, nombres de plataforma en mayúscula, y la mejor fila volteada a una barra ámbar sólida con una marca "◀" — como los tableros de la Avenida Oriental marcan su mejor tasa. Los números usan **DM Mono** para ese aire de ticker; el resto usa **Instrument Sans**. Sin tarjetas, sin badges, sin glow — solo filas, un borde delgado y la TRM impresa arriba como el encabezado del tablero.

## Stack

- Next.js 16 (App Router, Cache Components)
- TypeScript
- Tailwind CSS v4

No se instaló ninguna dependencia extra — todo corre con lo que ya trae `create-next-app`.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Tests

La lógica de negocio pura (cálculo de comisiones, respaldo de la TRM, formato/parseo de montos) vive en `lib/` sin dependencia de React, probada con el test runner nativo de Node:

```bash
npm test
```

Demo: https://cuanto-me-llega.vercel.app

## Fuentes de las comisiones (verificadas el 18 y 19-dic-2026)

| Plataforma | Recibir | Conversión | Retiro | Fuente |
|---|---|---|---|---|
| Global66 | Gratis (ACH) | ~1% (aprox., solo en el blog) | Sin costo reportado | Ayuda de Global66 + blog |
| Wise | — | Modelado como 2,302% (23,02 USD mostrados para 1.000 USD → Bancolombia) | Incluido | wise.com |
| Payoneer | 1% (mínimo 1 USD) | 1,2%–4% según el banco | Incluido | payoneer.com/pricing |
| PayPal | 5,4% + 0,30 USD | 3,5% | 3.500 COP por retiro | paypal.com/co |
| Giro bancario (SWIFT) | 15–35 USD | 3–6% según el banco | — | Rango típico, no verificado con un banco específico |

El GMF (4x1000) no aplica al dinero que entra, solo cuando lo retiras — y ni siquiera ahí, si tu cuenta está exenta (hasta 350 UVT al mes).

**Disclaimer:** estos son valores aproximados; cada plataforma puede cambiar sus tarifas cuando quiera. Verifica siempre la comisión vigente en la app antes de cobrar. Esto no es asesoría financiera.

Hecho con Claude Code como apoyo.

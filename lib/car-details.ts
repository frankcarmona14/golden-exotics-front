/**
 * Lee de `product.metadata` los datos de la ficha del coche (año, motor,
 * vídeo, perks…). Pura y defensiva: el admin escribe tipos estrictos, pero
 * metadata es JSON libre y un dato mal formado no debe romper la ficha.
 * Lo que falta o no es válido queda en `null` / lista vacía, y la UI lo oculta.
 */

export interface CarDetails {
  year: number | null
  engine: string | null
  horsepower: number | null
  /** Segundos de 0 a 60 mph. */
  zeroToSixty: number | null
  /** mph. */
  topSpeed: number | null
  included: string[]
  notIncluded: string[]
  videoUrl: string | null
  perks: string[]
  featured: boolean
}

function toNumber(value: unknown): number | null {
  if (typeof value === "number") {
    return Number.isFinite(value) && value > 0 ? value : null
  }
  if (typeof value === "string") {
    const n = Number(value.trim().replace(",", "."))
    return Number.isFinite(n) && n > 0 ? n : null
  }
  return null
}

function toText(value: unknown): string | null {
  if (typeof value !== "string") return null
  const text = value.trim()
  return text ? text : null
}

/** Array de strings, o un string separado por comas o saltos de línea. */
function toList(value: unknown): string[] {
  const raw = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(/[\n,]/)
      : []
  return raw
    .filter((v): v is string => typeof v === "string")
    .map((v) => v.trim())
    .filter(Boolean)
}

function toBoolean(value: unknown): boolean {
  return value === true || value === "true"
}

/**
 * Lista por defecto de la flota: se enseña cuando el coche no tiene la suya.
 * El admin (golden-exotic-store `src/admin/lib/car-details.ts`) ofrece las mismas
 * líneas como casillas: mantener ambas iguales.
 */
export const DEFAULT_INCLUDED = ["24/7 roadside assistance"]

export const DEFAULT_NOT_INCLUDED = [
  "Fuel (return at the same level)",
  "Tolls",
  "Traffic and parking tickets",
  "Delivery (priced by zone)",
]

/** Cada lista cae por separado a la de la flota si el coche no tiene la suya. */
const orDefault = (list: string[], fallback: string[]) =>
  list.length > 0 ? list : [...fallback]

export function readCarDetails(
  metadata: Record<string, unknown> | null | undefined
): CarDetails {
  const meta = metadata ?? {}
  return {
    year: toNumber(meta.year),
    engine: toText(meta.engine),
    horsepower: toNumber(meta.horsepower),
    zeroToSixty: toNumber(meta.zeroToSixty),
    topSpeed: toNumber(meta.topSpeed),
    included: orDefault(toList(meta.included), DEFAULT_INCLUDED),
    notIncluded: orDefault(toList(meta.notIncluded), DEFAULT_NOT_INCLUDED),
    videoUrl: toText(meta.videoUrl),
    perks: toList(meta.perks).map((p) => p.toLowerCase()),
    featured: toBoolean(meta.featured),
  }
}

export type CarVideo =
  | { kind: "embed"; src: string }
  | { kind: "file"; src: string }

const VIDEO_ID = /^[\w-]{6,}$/

/**
 * YouTube y Vimeo se incrustan; .mp4 va en <video>. Cualquier otra URL (o una
 * que no sea http/s) devuelve null y el vídeo no se muestra.
 */
export function parseVideoUrl(url: string | null): CarVideo | null {
  if (!url) return null
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return null
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null

  const host = parsed.hostname.replace(/^www\./, "")
  const parts = parsed.pathname.split("/").filter(Boolean)

  let youtubeId: string | null | undefined = null
  if (host === "youtu.be") {
    youtubeId = parts[0]
  } else if (host === "youtube.com" || host === "m.youtube.com") {
    youtubeId =
      parsed.pathname === "/watch"
        ? parsed.searchParams.get("v")
        : ["embed", "shorts", "live"].includes(parts[0] ?? "")
          ? parts[1]
          : null
  }
  if (youtubeId && VIDEO_ID.test(youtubeId)) {
    return {
      kind: "embed",
      src: `https://www.youtube-nocookie.com/embed/${youtubeId}`,
    }
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = parts.find((p) => /^\d+$/.test(p))
    if (id) return { kind: "embed", src: `https://player.vimeo.com/video/${id}` }
    return null
  }

  if (parsed.pathname.toLowerCase().endsWith(".mp4")) {
    return { kind: "file", src: parsed.toString() }
  }
  return null
}

/** Párrafos de un texto largo: se separan por líneas en blanco. */
export function splitParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
}

/**
 * Orden de "coches parecidos": mismo tipo de carrocería primero y, dentro de
 * cada grupo, el precio por día más cercano al del coche actual.
 */
export function pickSimilarCars<
  T extends { slug: string; bodyStyle: string; pricePerDay: string },
>(current: T, cars: T[], limit = 4): T[] {
  const price = Number(current.pricePerDay)
  const distance = (car: T) => Math.abs(Number(car.pricePerDay) - price)
  const rank = (car: T) => (car.bodyStyle === current.bodyStyle ? 0 : 1)
  return cars
    .filter((c) => c.slug !== current.slug)
    .sort((a, b) => rank(a) - rank(b) || distance(a) - distance(b))
    .slice(0, limit)
}

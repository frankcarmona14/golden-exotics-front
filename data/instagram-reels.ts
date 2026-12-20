/**
 * Reels de Instagram descargados a mano (de momento no hay conexión con la
 * API de Instagram). Para añadir uno:
 *
 * 1. Guarda el vídeo en `public/assets/reels/` (mp4, vertical 9:16, mejor
 *    por debajo de ~8 MB) y, si puedes, una imagen de portada (jpg) al lado.
 * 2. Añade una entrada aquí. El orden de la lista es el del carrusel.
 *
 * Con la lista vacía, la sección no se muestra en la home.
 */
export interface InstagramReel {
  /** Ruta del vídeo, p. ej. "/assets/reels/urus-brickell.mp4". */
  src: string
  /** Portada que se ve antes de que cargue el vídeo. Opcional. */
  poster?: string
  /** Enlace al reel en Instagram, para abrirlo allí. Opcional. */
  url?: string
  /** Descripción breve para lectores de pantalla, p. ej. "Lamborghini Urus en Brickell". */
  alt: string
}

export const INSTAGRAM_REELS: InstagramReel[] = []

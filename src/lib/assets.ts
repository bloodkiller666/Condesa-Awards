/**
 * Assets alojados en Cloudflare R2 (credenciales/URL en .env.local).
 * Se exportan como constantes para reutilizarlas en cualquier componente.
 */

/** Logo oficial de Condesa Awards (webp). */
export const LOGO_URL =
  "https://pub-53e40d5efaa74d428edff220a9eb1b21.r2.dev/Condesa%20Awards/1472319345874047028.webp";

/** Video de fondo en loop (mp4) para votación y ganadores. */
export const BG_VIDEO_URL =
  "https://pub-53e40d5efaa74d428edff220a9eb1b21.r2.dev/Condesa%20Awards/Loop%20(1).mp4";

/** Música de la intro: Europe - "The Final Countdown". */
export const INTRO_AUDIO_URL =
  "https://pub-53e40d5efaa74d428edff220a9eb1b21.r2.dev/Condesa%20Awards/The%20Final%20Countdown.mp3";

/** Foto de perfil para los créditos (carpeta "Condesa Awards" en R2). */
export const creditPhoto = (file: string) =>
  `https://pub-53e40d5efaa74d428edff220a9eb1b21.r2.dev/Condesa%20Awards/${file}.webp`;

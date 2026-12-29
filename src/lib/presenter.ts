import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Modo presentador: solo quien conoce PRESENTER_KEY (variable de entorno del
 * servidor, nunca expuesta al navegador) puede ver los ganadores mientras el
 * público espera la revelación en directo.
 *
 * Entrando una vez en /presentador?key=... se guarda una cookie httpOnly con
 * un derivado (SHA-256) de la clave, no la clave en claro.
 */
export const PRESENTER_COOKIE = "condesa_presenter";

const MIN_KEY_LENGTH = 12;

/** Deriva el token de cookie a partir de una clave. */
export function tokenFor(key: string): string {
  return createHash("sha256").update(`condesa-presenter:${key}`).digest("hex");
}

/** Token válido; null si PRESENTER_KEY no existe o es demasiado corta. */
export function presenterToken(): string | null {
  const key = process.env.PRESENTER_KEY;
  if (!key || key.length < MIN_KEY_LENGTH) return null;
  return tokenFor(key);
}

export function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export async function isPresenter(): Promise<boolean> {
  const expected = presenterToken();
  if (!expected) return false;
  const value = (await cookies()).get(PRESENTER_COOKIE)?.value;
  return !!value && safeEqual(value, expected);
}

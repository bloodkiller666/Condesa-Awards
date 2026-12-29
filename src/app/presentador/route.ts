import { NextResponse, type NextRequest } from "next/server";
import { PRESENTER_COOKIE, presenterToken, safeEqual, tokenFor } from "@/lib/presenter";

export const dynamic = "force-dynamic";

/**
 * /presentador?key=TU_CLAVE  -> activa el modo presentador en este navegador.
 * /presentador?salir=1       -> lo desactiva.
 * Siempre redirige a la portada; ante una clave incorrecta no revela nada.
 */
export function GET(request: NextRequest) {
  const res = NextResponse.redirect(new URL("/", request.url));
  res.headers.set("Cache-Control", "no-store");

  if (request.nextUrl.searchParams.get("salir")) {
    res.cookies.delete(PRESENTER_COOKIE);
    return res;
  }

  const expected = presenterToken();
  const given = request.nextUrl.searchParams.get("key") ?? "";
  if (expected && given && safeEqual(tokenFor(given), expected)) {
    res.cookies.set(PRESENTER_COOKIE, expected, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 3 // 3 días
    });
  }
  return res;
}

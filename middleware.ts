import { NextResponse } from "next/server";

import type {
  NextRequest,
} from "next/server";

export function middleware(
  request: NextRequest
) {

  const token =
    request.cookies.get(
      "senthix_token"
    );

  const isAuthPage =
    request.nextUrl.pathname ===
    "/auth";

  // USER NOT LOGGED IN
  if (
    !token &&
    !isAuthPage
  ) {

    return NextResponse.redirect(

      new URL(
        "/auth",
        request.url
      )
    );
  }

  // USER ALREADY LOGGED IN
  if (
    token &&
    isAuthPage
  ) {

    return NextResponse.redirect(

      new URL(
        "/",
        request.url
      )
    );
  }

  return NextResponse.next();
}

export const config = {

  matcher: [

    "/",

    "/auth",
  ],
};
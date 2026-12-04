import { NextResponse } from "next/server";

// Scratchboard only: panel pages are open for visual review.
export function proxy() { return NextResponse.next(); }
export const config = { matcher: ["/admin/:path*", "/reception/:path*", "/therapist/:path*"] };

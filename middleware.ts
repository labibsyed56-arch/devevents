import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
    if (
        req.nextUrl.pathname.startsWith("/admin") &&
        !req.nextUrl.pathname.startsWith("/admin/login")
    ) {
        const token = req.cookies.get("admin_token");

        if (!token) {
            return NextResponse.redirect(
                new URL("/admin/login", req.url)
            );
        }
    }

    return NextResponse.next();
}
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
    const { username, password } = await req.json();

    if (
        username === process.env.ADMIN_USER &&
        password === process.env.ADMIN_PASS
    ) {
        const token = jwt.sign(
            { role: "admin" },
            process.env.JWT_SECRET as string,
            { expiresIn: "2h" }
        );

        const response = NextResponse.json({ success: true });

        response.cookies.set("admin_token", token, {
            httpOnly: true,
            path: "/",
        });

        return response;
    }

    return NextResponse.json({ success: false }, { status: 401 });
}
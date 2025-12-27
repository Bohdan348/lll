import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getAdminPassword() {
    const pw = process.env.ADMIN_PASSWORD;
    if (!pw) throw new Error("ADMIN_PASSWORD is not set");
    return pw;
}

export async function POST(request: Request) {
    try {
        const { password } = await request.json().catch(() => ({ password: "" }));
        const adminPw = getAdminPassword();

        if (password === adminPw) return NextResponse.json({ success: true });

        return NextResponse.json({ error: "Invalid password" }, { status: 401 });
    } catch (err) {
        console.error("Admin auth error:", err);
        return NextResponse.json({ error: "Authentication failed" }, { status: 500 });
    }
}

export async function GET(request: Request) {
    try {
        const authHeader = request.headers.get("authorization");
        const password = authHeader?.replace("Bearer ", "") ?? "";
        const adminPw = getAdminPassword();

        if (password !== adminPw) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // 👇 Lazy import so build won't crash if prisma/db isn't ready at import time
        const { prisma } = await import("@/lib/db");

        const submissions = await prisma.rFQSubmission.findMany({
            orderBy: { createdAt: "desc" },
            select: {
                id: true,
                createdAt: true,
                valveType: true,
                size: true,
                pressureClass: true,
                material: true,
                endConnection: true,
                quantity: true,
                timeline: true,
                application: true,
                requiredDocs: true,
                companyName: true,
                contactName: true,
                email: true,
                phone: true,
                status: true,
            },
        });

        return NextResponse.json({ submissions });
    } catch (err) {
        console.error("Admin fetch error:", err);
        return NextResponse.json({ error: "Failed to fetch submissions" }, { status: 500 });
    }
}
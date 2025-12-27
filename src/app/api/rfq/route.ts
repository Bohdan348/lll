import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Honeypot check
        if (body.website) {
            return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
        }

        // Validate required fields
        const requiredFields = [
            "valveType",
            "size",
            "pressureClass",
            "material",
            "endConnection",
            "quantity",
            "timeline",
            "application",
            "companyName",
            "contactName",
            "email",
        ];

        for (const field of requiredFields) {
            if (!body[field]) {
                return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 });
            }
        }

        // ✅ Lazy import prisma so build on Vercel won't crash if env/db isn't ready at import time
        const { prisma } = await import("@/lib/db");

        const submission = await prisma.rFQSubmission.create({
            data: {
                valveType: body.valveType,
                size: body.size,
                pressureClass: body.pressureClass,
                material: body.material,
                endConnection: body.endConnection,
                quantity: parseInt(body.quantity, 10),
                timeline: body.timeline,
                application: body.application,
                requiredDocs: body.requiredDocs || null,
                companyName: body.companyName,
                contactName: body.contactName,
                email: body.email,
                phone: body.phone || null,
                message: body.message || null,
                ipAddress:
                    request.headers.get("x-forwarded-for") ||
                    request.headers.get("x-real-ip") ||
                    null,
                userAgent: request.headers.get("user-agent") || null,
            },
        });

        return NextResponse.json({ success: true, id: submission.id });
    } catch (error) {
        console.error("RFQ submission error:", error);
        return NextResponse.json({ error: "Failed to submit RFQ" }, { status: 500 });
    }
}
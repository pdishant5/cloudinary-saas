import { PrismaClient } from "@/generated/prisma";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
    try {
        const videos = await prisma.video.findMany({
            orderBy: { createdAt: "desc" }
        });
        return NextResponse.json(videos, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: "Error fetching videos!" }, { status: 500 });
    } finally {
        await prisma.$disconnect();
    }
};
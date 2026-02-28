import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/revenues — fetch all entries (newest first)
export async function GET() {
  try {
    const revenues = await prisma.dailyRevenue.findMany({
      orderBy: { date: "desc" },
    });
    return NextResponse.json(revenues);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch revenues" }, { status: 500 });
  }
}

// POST /api/revenues — create a new entry
export async function POST(request) {
  try {
    const body = await request.json();
    const { date, playstation, babyfoot, notes } = body;

    if (!date) {
      return NextResponse.json({ error: "Date is required" }, { status: 400 });
    }

    const revenue = await prisma.dailyRevenue.create({
      data: {
        date,
        playstation: parseFloat(playstation) || 0,
        babyfoot: parseFloat(babyfoot) || 0,
        notes: notes || null,
      },
    });

    return NextResponse.json(revenue, { status: 201 });
  } catch (error) {
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "An entry for this date already exists" },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: "Failed to create entry" }, { status: 500 });
  }
}

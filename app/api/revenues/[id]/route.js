import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// PUT /api/revenues/[id] — update an entry
export async function PUT(request, { params }) {
  try {
    const id = parseInt(params.id);
    const body = await request.json();
    const { date, playstation, babyfoot, notes } = body;

    const revenue = await prisma.dailyRevenue.update({
      where: { id },
      data: {
        date,
        playstation: parseFloat(playstation) || 0,
        babyfoot: parseFloat(babyfoot) || 0,
        notes: notes || null,
      },
    });

    return NextResponse.json(revenue);
  } catch (error) {
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Entry not found" }, { status: 404 });
    }
    return NextResponse.json({ error: "Failed to update entry" }, { status: 500 });
  }
}

// DELETE /api/revenues/[id] — delete an entry
export async function DELETE(request, { params }) {
  try {
    const id = parseInt(params.id);
    await prisma.dailyRevenue.delete({ where: { id } });
    return NextResponse.json({ message: "Entry deleted" });
  } catch (error) {
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Entry not found" }, { status: 404 });
    }
    return NextResponse.json({ error: "Failed to delete entry" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// PUT /api/expenses/[id] — update an expense
export async function PUT(request, { params }) {
  try {
    const id = parseInt(params.id);
    const body = await request.json();
    const { date, amount, category, description } = body;

    const expense = await prisma.expense.update({
      where: { id },
      data: {
        date,
        amount: parseFloat(amount),
        category,
        description: description || null,
      },
    });

    return NextResponse.json(expense);
  } catch (error) {
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Expense not found" }, { status: 404 });
    }
    return NextResponse.json({ error: "Failed to update expense" }, { status: 500 });
  }
}

// DELETE /api/expenses/[id] — delete an expense
export async function DELETE(request, { params }) {
  try {
    const id = parseInt(params.id);
    await prisma.expense.delete({ where: { id } });
    return NextResponse.json({ message: "Expense deleted" });
  } catch (error) {
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Expense not found" }, { status: 404 });
    }
    return NextResponse.json({ error: "Failed to delete expense" }, { status: 500 });
  }
}

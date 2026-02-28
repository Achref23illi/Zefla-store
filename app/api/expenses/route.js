import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/expenses — fetch all expenses (newest first)
export async function GET() {
  try {
    const expenses = await prisma.expense.findMany({
      orderBy: { date: "desc" },
    });
    return NextResponse.json(expenses);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch expenses" }, { status: 500 });
  }
}

// POST /api/expenses — create a new expense
export async function POST(request) {
  try {
    const body = await request.json();
    const { date, amount, category, description } = body;

    if (!date || !category) {
      return NextResponse.json({ error: "Date and category are required" }, { status: 400 });
    }

    if (!amount || parseFloat(amount) <= 0) {
      return NextResponse.json({ error: "Amount must be greater than 0" }, { status: 400 });
    }

    const expense = await prisma.expense.create({
      data: {
        date,
        amount: parseFloat(amount),
        category,
        description: description || null,
      },
    });

    return NextResponse.json(expense, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create expense" }, { status: 500 });
  }
}

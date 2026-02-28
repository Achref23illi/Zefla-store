"use client";

import { useState } from "react";
import RevenueTable from "./RevenueTable";
import ExpenseTable from "./ExpenseTable";

export default function HistoryView({
  revenues,
  expenses,
  onUpdateRevenue,
  onDeleteRevenue,
  onUpdateExpense,
  onDeleteExpense,
}) {
  const [mode, setMode] = useState("revenue");

  return (
    <div className="space-y-4">
      {/* Revenue / Expense toggle */}
      <div className="pill-toggle">
        <button
          onClick={() => setMode("revenue")}
          className={`pill-btn ${mode === "revenue" ? "pill-btn-active text-blue-600" : ""}`}
        >
          Revenue
          {revenues.length > 0 && (
            <span className="ml-1.5 text-xs bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full">
              {revenues.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setMode("expense")}
          className={`pill-btn ${mode === "expense" ? "pill-btn-active text-red-600" : ""}`}
        >
          Expenses
          {expenses.length > 0 && (
            <span className="ml-1.5 text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full">
              {expenses.length}
            </span>
          )}
        </button>
      </div>

      <div key={mode} className="tab-content-enter">
        {mode === "revenue" ? (
          <RevenueTable
            revenues={revenues}
            onUpdate={onUpdateRevenue}
            onDelete={onDeleteRevenue}
          />
        ) : (
          <ExpenseTable
            expenses={expenses}
            onUpdate={onUpdateExpense}
            onDelete={onDeleteExpense}
          />
        )}
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import RevenueForm from "./RevenueForm";
import ExpenseForm from "./ExpenseForm";

export default function AddEntryView({ onAddRevenue, onAddExpense, initialMode }) {
  const [mode, setMode] = useState(initialMode || "revenue");

  useEffect(() => {
    if (initialMode) setMode(initialMode);
  }, [initialMode]);

  return (
    <div className="space-y-4">
      {/* Revenue / Expense toggle */}
      <div className="pill-toggle">
        <button
          onClick={() => setMode("revenue")}
          className={`pill-btn ${mode === "revenue" ? "pill-btn-active text-blue-600" : ""}`}
        >
          Revenue
        </button>
        <button
          onClick={() => setMode("expense")}
          className={`pill-btn ${mode === "expense" ? "pill-btn-active text-red-600" : ""}`}
        >
          Expense
        </button>
      </div>

      <div className="card">
        <h2 className="font-semibold text-gray-800 mb-4">
          {mode === "revenue" ? "Add Revenue" : "Add Expense"}
        </h2>
        <div key={mode} className="tab-content-enter">
          {mode === "revenue" ? (
            <RevenueForm onSuccess={onAddRevenue} />
          ) : (
            <ExpenseForm onSuccess={onAddExpense} />
          )}
        </div>
      </div>
    </div>
  );
}

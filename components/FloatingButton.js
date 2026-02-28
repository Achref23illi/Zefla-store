"use client";

import { useState } from "react";

export default function FloatingButton({ onAddRevenue, onAddExpense, visible }) {
  const [expanded, setExpanded] = useState(false);

  if (!visible) return null;

  return (
    <>
      {/* Backdrop */}
      {expanded && (
        <div
          className="sm:hidden fixed inset-0 bg-black/20 z-40"
          onClick={() => setExpanded(false)}
        />
      )}

      <div className="sm:hidden fixed bottom-20 right-4 z-50 flex flex-col items-end">
        {/* Sub-buttons */}
        <div
          className={`flex flex-col gap-2 mb-3 transition-all duration-200 ${
            expanded
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4 pointer-events-none"
          }`}
        >
          <button
            onClick={() => {
              setExpanded(false);
              onAddRevenue();
            }}
            className="flex items-center gap-2 bg-emerald-500 text-white pl-4 pr-5 py-2.5 rounded-full shadow-lg text-sm font-medium hover:bg-emerald-600 active:scale-95 transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Revenue
          </button>
          <button
            onClick={() => {
              setExpanded(false);
              onAddExpense();
            }}
            className="flex items-center gap-2 bg-red-500 text-white pl-4 pr-5 py-2.5 rounded-full shadow-lg text-sm font-medium hover:bg-red-600 active:scale-95 transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
            </svg>
            Expense
          </button>
        </div>

        {/* Main FAB */}
        <button
          onClick={() => setExpanded((v) => !v)}
          className="w-14 h-14 rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30 flex items-center justify-center active:scale-95 transition-all duration-200"
        >
          <svg
            className={`w-6 h-6 transition-transform duration-200 ${
              expanded ? "rotate-45" : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
    </>
  );
}

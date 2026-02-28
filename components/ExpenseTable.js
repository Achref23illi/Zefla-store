"use client";

import { useState } from "react";
import ExpenseForm from "./ExpenseForm";
import { getCategoryInfo, fmt } from "@/lib/constants";

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split("-");
  return `${d}/${m}/${y}`;
}

export default function ExpenseTable({ expenses, onUpdate, onDelete }) {
  const [editId, setEditId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  async function handleDelete(id) {
    if (!confirm("Delete this expense?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/expenses/${id}`, { method: "DELETE" });
      if (res.ok) onDelete(id);
    } finally {
      setDeletingId(null);
    }
  }

  function categoryLabel(value) {
    const info = getCategoryInfo(value);
    return info ? `${info.icon} ${info.label}` : value;
  }

  function categoryIcon(value) {
    const info = getCategoryInfo(value);
    return info ? info.icon : "\uD83D\uDCCB";
  }

  if (expenses.length === 0) {
    return (
      <div className="card text-center py-12 text-gray-400">
        <p className="text-4xl mb-3">{"\uD83D\uDCB8"}</p>
        <p className="font-medium">No expenses yet</p>
        <p className="text-sm">Add your first expense to start tracking</p>
      </div>
    );
  }

  return (
    <>
      {/* Mobile: card list */}
      <div className="sm:hidden space-y-3">
        {expenses.map((entry) => {
          const isEditing = editId === entry.id;

          if (isEditing) {
            return (
              <div key={entry.id} className="card bg-red-50/50">
                <ExpenseForm
                  editEntry={entry}
                  onSuccess={(updated) => { onUpdate(updated); setEditId(null); }}
                  onCancel={() => setEditId(null)}
                />
              </div>
            );
          }

          return (
            <div key={entry.id} className="card">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{categoryIcon(entry.category)}</span>
                  <div>
                    <span className="font-medium text-gray-800 text-sm block">
                      {getCategoryInfo(entry.category)?.label || entry.category}
                    </span>
                    <span className="text-xs text-gray-400">{formatDate(entry.date)}</span>
                  </div>
                </div>
                <span className="text-lg font-bold text-red-600">-{fmt(entry.amount)}</span>
              </div>
              {entry.description && (
                <p className="text-xs text-gray-400 mb-3 truncate">{entry.description}</p>
              )}
              <div className="flex gap-3 border-t border-gray-100 pt-3">
                <button
                  onClick={() => setEditId(entry.id)}
                  className="text-sm text-blue-600 font-medium"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(entry.id)}
                  disabled={deletingId === entry.id}
                  className="text-sm text-red-500 font-medium disabled:opacity-50"
                >
                  {deletingId === entry.id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop: table */}
      <div className="hidden sm:block card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-4 py-3 font-medium text-gray-600">Date</th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">Category</th>
                <th className="text-right px-4 py-3 font-medium text-red-500">Amount</th>
                <th className="text-left px-4 py-3 font-medium text-gray-400">Description</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((entry) => {
                const isEditing = editId === entry.id;

                if (isEditing) {
                  return (
                    <tr key={entry.id} className="border-b border-gray-100 bg-red-50/50">
                      <td colSpan={5} className="px-4 py-4">
                        <ExpenseForm
                          editEntry={entry}
                          onSuccess={(updated) => { onUpdate(updated); setEditId(null); }}
                          onCancel={() => setEditId(null)}
                        />
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr
                    key={entry.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3 font-medium text-gray-800">{formatDate(entry.date)}</td>
                    <td className="px-4 py-3 text-gray-700">{categoryLabel(entry.category)}</td>
                    <td className="px-4 py-3 text-right font-bold text-red-600">-{fmt(entry.amount)}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs max-w-[180px] truncate">
                      {entry.description || "\u2014"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => setEditId(entry.id)}
                          className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(entry.id)}
                          disabled={deletingId === entry.id}
                          className="text-xs text-red-500 hover:text-red-700 font-medium disabled:opacity-50"
                        >
                          {deletingId === entry.id ? "..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

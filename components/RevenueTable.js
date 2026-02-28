"use client";

import { useState } from "react";
import RevenueForm from "./RevenueForm";

const fmt = (n) =>
  new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 0 }).format(n) + " DA";

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split("-");
  return `${d}/${m}/${y}`;
}

export default function RevenueTable({ revenues, onUpdate, onDelete }) {
  const [editId, setEditId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  async function handleDelete(id) {
    if (!confirm("Delete this entry?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/revenues/${id}`, { method: "DELETE" });
      if (res.ok) onDelete(id);
    } finally {
      setDeletingId(null);
    }
  }

  if (revenues.length === 0) {
    return (
      <div className="card text-center py-12 text-gray-400">
        <p className="text-4xl mb-3">📋</p>
        <p className="font-medium">No entries yet</p>
        <p className="text-sm">Add your first daily revenue above</p>
      </div>
    );
  }

  return (
    <>
      {/* Mobile: card list */}
      <div className="sm:hidden space-y-3">
        {revenues.map((entry) => {
          const total = entry.playstation + entry.babyfoot;
          const isEditing = editId === entry.id;

          if (isEditing) {
            return (
              <div key={entry.id} className="card bg-blue-50">
                <RevenueForm
                  editEntry={entry}
                  onSuccess={(updated) => { onUpdate(updated); setEditId(null); }}
                  onCancel={() => setEditId(null)}
                />
              </div>
            );
          }

          return (
            <div key={entry.id} className="card">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-gray-800">{formatDate(entry.date)}</span>
                <span className="text-lg font-bold text-gray-900">{fmt(total)}</span>
              </div>
              <div className="flex gap-4 text-sm mb-3">
                <div>
                  <span className="text-xs text-purple-500 font-medium block">🎮 PlayStation</span>
                  <span className="text-purple-700 font-semibold">{fmt(entry.playstation)}</span>
                </div>
                <div>
                  <span className="text-xs text-orange-500 font-medium block">⚽ Babyfoot</span>
                  <span className="text-orange-600 font-semibold">{fmt(entry.babyfoot)}</span>
                </div>
              </div>
              {entry.notes && (
                <p className="text-xs text-gray-400 mb-3 truncate">{entry.notes}</p>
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
                <th className="text-right px-4 py-3 font-medium text-purple-600">🎮 PlayStation</th>
                <th className="text-right px-4 py-3 font-medium text-orange-500">⚽ Babyfoot</th>
                <th className="text-right px-4 py-3 font-medium text-gray-600">Total</th>
                <th className="text-left px-4 py-3 font-medium text-gray-400">Notes</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {revenues.map((entry) => {
                const total = entry.playstation + entry.babyfoot;
                const isEditing = editId === entry.id;

                if (isEditing) {
                  return (
                    <tr key={entry.id} className="border-b border-gray-100 bg-blue-50">
                      <td colSpan={6} className="px-4 py-4">
                        <RevenueForm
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
                    <td className="px-4 py-3 text-right text-purple-700">{fmt(entry.playstation)}</td>
                    <td className="px-4 py-3 text-right text-orange-600">{fmt(entry.babyfoot)}</td>
                    <td className="px-4 py-3 text-right font-bold text-gray-900">{fmt(total)}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs max-w-[140px] truncate">
                      {entry.notes || "—"}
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

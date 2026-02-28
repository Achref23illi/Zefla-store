"use client";

import { useState } from "react";
import { EXPENSE_CATEGORIES } from "@/lib/constants";

export default function ExpenseForm({ onSuccess, editEntry, onCancel }) {
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    date: editEntry?.date ?? today,
    amount: editEntry?.amount ?? "",
    category: editEntry?.category ?? "",
    description: editEntry?.description ?? "",
  });
  const [customCategory, setCustomCategory] = useState(
    editEntry?.category && ![...EXPENSE_CATEGORIES.store, ...EXPENSE_CATEGORIES.machine].some(c => c.value === editEntry.category)
      ? editEntry.category
      : ""
  );
  const [showCustom, setShowCustom] = useState(
    editEntry?.category && ![...EXPENSE_CATEGORIES.store, ...EXPENSE_CATEGORIES.machine].some(c => c.value === editEntry.category)
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isEdit = !!editEntry;

  function handleChange(e) {
    const { name, value } = e.target;
    if (name === "category") {
      if (value === "__custom__") {
        setShowCustom(true);
        setForm((prev) => ({ ...prev, category: "" }));
      } else {
        setShowCustom(false);
        setCustomCategory("");
        setForm((prev) => ({ ...prev, category: value }));
      }
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const finalCategory = showCustom ? customCategory.trim() : form.category;

    if (!finalCategory) {
      setError("Please select or enter a category");
      setLoading(false);
      return;
    }

    const payload = {
      date: form.date,
      amount: form.amount,
      category: finalCategory,
      description: form.description,
    };

    const url = isEdit ? `/api/expenses/${editEntry.id}` : "/api/expenses";
    const method = isEdit ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      onSuccess(data, isEdit);

      if (!isEdit) {
        setForm({ date: today, amount: "", category: "", description: "" });
        setShowCustom(false);
        setCustomCategory("");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="label">Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            className="input"
          />
        </div>
        <div>
          <label className="label">Amount (DA)</label>
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            min="0"
            step="10"
            placeholder="0"
            required
            className="input"
          />
        </div>
      </div>

      <div>
        <label className="label">Category</label>
        <select
          name="category"
          value={showCustom ? "__custom__" : form.category}
          onChange={handleChange}
          className="input"
          required={!showCustom}
        >
          <option value="">Select a category...</option>
          <optgroup label="Store Expenses">
            {EXPENSE_CATEGORIES.store.map((c) => (
              <option key={c.value} value={c.value}>
                {c.icon} {c.label}
              </option>
            ))}
          </optgroup>
          <optgroup label="Machine Expenses">
            {EXPENSE_CATEGORIES.machine.map((c) => (
              <option key={c.value} value={c.value}>
                {c.icon} {c.label}
              </option>
            ))}
          </optgroup>
          <option value="__custom__">Other (custom)...</option>
        </select>
      </div>

      {showCustom && (
        <div>
          <label className="label">Custom Category</label>
          <input
            type="text"
            value={customCategory}
            onChange={(e) => {
              setCustomCategory(e.target.value);
              setError("");
            }}
            placeholder="e.g. Office supplies, Snacks..."
            className="input"
            required
          />
        </div>
      )}

      <div>
        <label className="label">Description (optional)</label>
        <input
          type="text"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="e.g. Monthly rent, New PS4 controller..."
          className="input"
        />
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>
      )}

      <div className="flex gap-2">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Saving..." : isEdit ? "Update Expense" : "Add Expense"}
        </button>
        {isEdit && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

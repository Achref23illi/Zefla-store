"use client";

import { useState } from "react";

export default function RevenueForm({ onSuccess, editEntry, onCancel }) {
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    date: editEntry?.date ?? today,
    playstation: editEntry?.playstation ?? "",
    babyfoot: editEntry?.babyfoot ?? "",
    notes: editEntry?.notes ?? "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isEdit = !!editEntry;

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const payload = {
      date: form.date,
      playstation: form.playstation === "" ? 0 : form.playstation,
      babyfoot: form.babyfoot === "" ? 0 : form.babyfoot,
      notes: form.notes,
    };

    const url = isEdit ? `/api/revenues/${editEntry.id}` : "/api/revenues";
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
        setForm({ date: today, playstation: "", babyfoot: "", notes: "" });
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
          <label className="label">
            <span className="text-purple-600">🎮</span> PlayStation (DA)
          </label>
          <input
            type="number"
            name="playstation"
            value={form.playstation}
            onChange={handleChange}
            min="0"
            step="50"
            placeholder="0"
            className="input"
          />
        </div>
        <div>
          <label className="label">
            <span className="text-orange-500">⚽</span> Babyfoot (DA)
          </label>
          <input
            type="number"
            name="babyfoot"
            value={form.babyfoot}
            onChange={handleChange}
            min="0"
            step="50"
            placeholder="0"
            className="input"
          />
        </div>
      </div>

      <div>
        <label className="label">Notes (optional)</label>
        <input
          type="text"
          name="notes"
          value={form.notes}
          onChange={handleChange}
          placeholder="e.g. busy weekend, school holiday..."
          className="input"
        />
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>
      )}

      <div className="flex gap-2">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Saving..." : isEdit ? "Update Entry" : "Add Entry"}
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

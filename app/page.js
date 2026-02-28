"use client";

import { useEffect, useState } from "react";
import StatsCards from "@/components/StatsCards";
import RevenueForm from "@/components/RevenueForm";
import RevenueTable from "@/components/RevenueTable";

export default function HomePage() {
  const [revenues, setRevenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(true);

  useEffect(() => {
    fetch("/api/revenues")
      .then((r) => r.json())
      .then((data) => {
        setRevenues(Array.isArray(data) ? data : []);
      })
      .finally(() => setLoading(false));
  }, []);

  function handleAdd(newEntry) {
    setRevenues((prev) => [newEntry, ...prev].sort((a, b) => b.date.localeCompare(a.date)));
  }

  function handleUpdate(updated) {
    setRevenues((prev) =>
      prev.map((r) => (r.id === updated.id ? updated : r))
    );
  }

  function handleDelete(id) {
    setRevenues((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      {loading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 animate-pulse">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card h-20 bg-gray-100" />
          ))}
        </div>
      ) : (
        <StatsCards revenues={revenues} />
      )}

      {/* Add Entry */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-800">
            {showForm ? "Add Daily Entry" : "Daily Entries"}
          </h2>
          <button
            onClick={() => setShowForm((v) => !v)}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            {showForm ? "Hide form" : "+ Add entry"}
          </button>
        </div>
        {showForm && <RevenueForm onSuccess={handleAdd} />}
      </div>

      {/* History */}
      <div>
        <h2 className="font-semibold text-gray-800 mb-3">
          History{" "}
          {revenues.length > 0 && (
            <span className="text-gray-400 font-normal text-sm">({revenues.length} entries)</span>
          )}
        </h2>
        {loading ? (
          <div className="card h-40 animate-pulse bg-gray-100" />
        ) : (
          <RevenueTable
            revenues={revenues}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}

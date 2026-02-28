"use client";

import { useEffect, useState } from "react";
import StatsCards from "@/components/StatsCards";
import AddEntryView from "@/components/AddEntryView";
import HistoryView from "@/components/HistoryView";
import BottomNav from "@/components/BottomNav";
import FloatingButton from "@/components/FloatingButton";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [addMode, setAddMode] = useState("revenue");
  const [revenues, setRevenues] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/revenues").then((r) => r.json()),
      fetch("/api/expenses").then((r) => r.json()),
    ])
      .then(([revData, expData]) => {
        setRevenues(Array.isArray(revData) ? revData : []);
        setExpenses(Array.isArray(expData) ? expData : []);
      })
      .finally(() => setLoading(false));
  }, []);

  // Revenue handlers
  function handleAddRevenue(newEntry) {
    setRevenues((prev) =>
      [newEntry, ...prev].sort((a, b) => b.date.localeCompare(a.date))
    );
  }

  function handleUpdateRevenue(updated) {
    setRevenues((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  }

  function handleDeleteRevenue(id) {
    setRevenues((prev) => prev.filter((r) => r.id !== id));
  }

  // Expense handlers
  function handleAddExpense(newExpense) {
    setExpenses((prev) =>
      [newExpense, ...prev].sort((a, b) => b.date.localeCompare(a.date))
    );
  }

  function handleUpdateExpense(updated) {
    setExpenses((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
  }

  function handleDeleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  // FAB handlers
  function handleFABRevenue() {
    setAddMode("revenue");
    setActiveTab("add");
  }

  function handleFABExpense() {
    setAddMode("expense");
    setActiveTab("add");
  }

  return (
    <>
      {/* Desktop tab bar */}
      <div className="hidden sm:flex rounded-xl bg-gray-100 p-1 mb-6">
        {[
          { id: "dashboard", label: "Dashboard" },
          { id: "add", label: "Add Entry" },
          { id: "history", label: "History" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id
                ? "bg-white shadow-sm text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div key={activeTab} className="tab-content-enter">
        {activeTab === "dashboard" && (
          <>
            {loading ? (
              <div className="space-y-3 animate-pulse">
                <div className="card h-28 bg-gray-100" />
                <div className="grid grid-cols-2 gap-3">
                  <div className="card h-24 bg-gray-100" />
                  <div className="card h-24 bg-gray-100" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="card h-20 bg-gray-100" />
                  <div className="card h-20 bg-gray-100" />
                </div>
              </div>
            ) : (
              <StatsCards revenues={revenues} expenses={expenses} />
            )}
          </>
        )}

        {activeTab === "add" && (
          <AddEntryView
            onAddRevenue={handleAddRevenue}
            onAddExpense={handleAddExpense}
            initialMode={addMode}
          />
        )}

        {activeTab === "history" && (
          <>
            {loading ? (
              <div className="card h-40 animate-pulse bg-gray-100" />
            ) : (
              <HistoryView
                revenues={revenues}
                expenses={expenses}
                onUpdateRevenue={handleUpdateRevenue}
                onDeleteRevenue={handleDeleteRevenue}
                onUpdateExpense={handleUpdateExpense}
                onDeleteExpense={handleDeleteExpense}
              />
            )}
          </>
        )}
      </div>

      {/* FAB - mobile only, hidden on add tab */}
      <FloatingButton
        onAddRevenue={handleFABRevenue}
        onAddExpense={handleFABExpense}
        visible={activeTab !== "add"}
      />

      {/* Bottom nav - mobile only */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </>
  );
}

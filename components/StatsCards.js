"use client";

import { fmt } from "@/lib/constants";

export default function StatsCards({ revenues, expenses }) {
  const totalPlaystation = revenues.reduce((s, r) => s + r.playstation, 0);
  const totalBabyfoot = revenues.reduce((s, r) => s + r.babyfoot, 0);
  const totalRevenue = totalPlaystation + totalBabyfoot;
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const netProfit = totalRevenue - totalExpenses;

  // This month
  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const monthRevenues = revenues.filter((r) => r.date.startsWith(thisMonth));
  const monthExpenses = expenses.filter((e) => e.date.startsWith(thisMonth));
  const monthRevTotal = monthRevenues.reduce((s, r) => s + r.playstation + r.babyfoot, 0);
  const monthExpTotal = monthExpenses.reduce((s, e) => s + e.amount, 0);
  const monthNet = monthRevTotal - monthExpTotal;

  // Today
  const today = now.toISOString().split("T")[0];
  const todayEntry = revenues.find((r) => r.date === today);
  const todayRevenue = todayEntry ? todayEntry.playstation + todayEntry.babyfoot : 0;
  const todayExpenses = expenses
    .filter((e) => e.date === today)
    .reduce((s, e) => s + e.amount, 0);
  const todayNet = todayRevenue - todayExpenses;
  const hasTodayData = todayEntry || todayExpenses > 0;

  return (
    <div className="space-y-3">
      {/* Net Profit - Hero Card */}
      <div
        className={`card p-6 ${
          netProfit >= 0
            ? "bg-gradient-to-br from-emerald-50 to-white"
            : "bg-gradient-to-br from-red-50 to-white"
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Net Profit (All Time)
            </span>
            <p
              className={`text-3xl font-extrabold mt-1 ${
                netProfit >= 0 ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {netProfit >= 0 ? "+" : ""}
              {fmt(netProfit)}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Revenue: {fmt(totalRevenue)} &middot; Expenses: {fmt(totalExpenses)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">{revenues.length} days tracked</p>
            {revenues.length > 0 && (
              <p className="text-sm text-gray-500">
                Avg/day:{" "}
                <span className="font-semibold text-gray-700">
                  {fmt(totalRevenue / revenues.length)}
                </span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Today + This Month */}
      <div className="grid grid-cols-2 gap-3">
        <div className="card bg-gradient-to-br from-blue-50 to-white">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Today
          </span>
          {hasTodayData ? (
            <>
              <p
                className={`text-xl font-bold mt-1 ${
                  todayNet >= 0 ? "text-blue-600" : "text-red-600"
                }`}
              >
                {todayNet >= 0 ? "+" : ""}
                {fmt(todayNet)}
              </p>
              <div className="text-xs text-gray-400 mt-1 space-y-0.5">
                <p>In: {fmt(todayRevenue)}</p>
                <p>Out: {fmt(todayExpenses)}</p>
              </div>
            </>
          ) : (
            <p className="text-xl font-bold mt-1 text-gray-300">&mdash;</p>
          )}
        </div>

        <div className="card bg-gradient-to-br from-emerald-50 to-white">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            This Month
          </span>
          <p
            className={`text-xl font-bold mt-1 ${
              monthNet >= 0 ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {monthNet >= 0 ? "+" : ""}
            {fmt(monthNet)}
          </p>
          <div className="text-xs text-gray-400 mt-1 space-y-0.5">
            <p>In: {fmt(monthRevTotal)}</p>
            <p>Out: {fmt(monthExpTotal)}</p>
          </div>
        </div>
      </div>

      {/* Revenue breakdown: PlayStation + Babyfoot */}
      <div className="grid grid-cols-2 gap-3">
        <div className="card bg-gradient-to-br from-purple-50 to-white">
          <span className="text-xs font-medium text-purple-500 uppercase tracking-wide">
            PlayStation
          </span>
          <p className="text-xl font-bold text-purple-600 mt-1">{fmt(totalPlaystation)}</p>
          <span className="text-xs text-gray-400">all time</span>
        </div>

        <div className="card bg-gradient-to-br from-orange-50 to-white">
          <span className="text-xs font-medium text-orange-500 uppercase tracking-wide">
            Babyfoot
          </span>
          <p className="text-xl font-bold text-orange-500 mt-1">{fmt(totalBabyfoot)}</p>
          <span className="text-xs text-gray-400">all time</span>
        </div>
      </div>

      {/* Total Expenses Card */}
      {totalExpenses > 0 && (
        <div className="card bg-gradient-to-br from-red-50 to-white">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-medium text-red-500 uppercase tracking-wide">
                Total Expenses
              </span>
              <p className="text-xl font-bold text-red-600 mt-1">{fmt(totalExpenses)}</p>
            </div>
            <span className="text-xs text-gray-400">{expenses.length} expenses</span>
          </div>
        </div>
      )}
    </div>
  );
}

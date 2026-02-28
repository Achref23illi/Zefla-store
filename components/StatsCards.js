"use client";

export default function StatsCards({ revenues }) {
  const totalPlaystation = revenues.reduce((s, r) => s + r.playstation, 0);
  const totalBabyfoot = revenues.reduce((s, r) => s + r.babyfoot, 0);
  const grandTotal = totalPlaystation + totalBabyfoot;

  // This month
  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const monthRevenues = revenues.filter((r) => r.date.startsWith(thisMonth));
  const monthTotal = monthRevenues.reduce((s, r) => s + r.playstation + r.babyfoot, 0);

  // Today
  const today = now.toISOString().split("T")[0];
  const todayEntry = revenues.find((r) => r.date === today);
  const todayTotal = todayEntry ? todayEntry.playstation + todayEntry.babyfoot : null;

  const fmt = (n) =>
    new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 0 }).format(n) + " DA";

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div className="card col-span-2 sm:col-span-1 flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Today</span>
        <span className="text-2xl font-bold text-blue-600">
          {todayTotal !== null ? fmt(todayTotal) : "—"}
        </span>
        {todayEntry && (
          <span className="text-xs text-gray-400">
            PS: {fmt(todayEntry.playstation)} · BF: {fmt(todayEntry.babyfoot)}
          </span>
        )}
      </div>

      <div className="card flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">This Month</span>
        <span className="text-xl font-bold text-emerald-600">{fmt(monthTotal)}</span>
        <span className="text-xs text-gray-400">{monthRevenues.length} days recorded</span>
      </div>

      <div className="card flex flex-col gap-1">
        <span className="text-xs font-medium text-purple-500 uppercase tracking-wide">
          🎮 PlayStation
        </span>
        <span className="text-xl font-bold text-purple-600">{fmt(totalPlaystation)}</span>
        <span className="text-xs text-gray-400">all time</span>
      </div>

      <div className="card flex flex-col gap-1">
        <span className="text-xs font-medium text-orange-500 uppercase tracking-wide">
          ⚽ Babyfoot
        </span>
        <span className="text-xl font-bold text-orange-500">{fmt(totalBabyfoot)}</span>
        <span className="text-xs text-gray-400">all time</span>
      </div>

      <div className="card col-span-2 sm:col-span-4 flex items-center justify-between">
        <div>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Grand Total (all time)
          </span>
          <p className="text-3xl font-extrabold text-gray-900 mt-1">{fmt(grandTotal)}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">{revenues.length} days tracked</p>
          {revenues.length > 0 && (
            <p className="text-sm text-gray-500">
              Avg/day:{" "}
              <span className="font-semibold text-gray-700">
                {fmt(grandTotal / revenues.length)}
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

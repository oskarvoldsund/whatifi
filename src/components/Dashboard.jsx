import { useState, useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { TrendingUp, TrendingDown, Zap, DollarSign, Leaf, AlertTriangle } from "lucide-react";
import { generateUsageData, marketPrices } from "../data/mockData";

const PERIOD_TABS = ["daily", "weekly", "monthly"];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-3 shadow-lg text-sm">
      <p className="font-semibold text-gray-700 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="font-medium">
          {p.name}: {p.value} kWh
        </p>
      ))}
    </div>
  );
};

export default function Dashboard({ profile }) {
  const [period, setPeriod] = useState("monthly");

  const usageData = useMemo(
    () => generateUsageData(profile.annualKwh),
    [profile.annualKwh]
  );

  const data = usageData[period];

  const totalActual = data.reduce((sum, d) => sum + d.actual, 0);
  const totalExpected = data.reduce((sum, d) => sum + d.expected, 0);
  const diffPct = ((totalActual - totalExpected) / totalExpected) * 100;
  const overBudget = diffPct > 0;

  const pricePerKwh = 1.42; // SunPower — top recommendation
  const periodCost = totalActual * pricePerKwh;

  const statsCards = [
    {
      label: period === "daily" ? "30-day usage" : period === "weekly" ? "12-week usage" : "Annual usage",
      value: `${totalActual.toLocaleString(undefined, { maximumFractionDigits: 0 })} kWh`,
      icon: Zap,
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
    },
    {
      label: "Period cost (est.)",
      value: `R${periodCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
      icon: DollarSign,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      label: "vs target",
      value: `${overBudget ? "+" : ""}${diffPct.toFixed(1)}%`,
      icon: overBudget ? TrendingUp : TrendingDown,
      iconBg: overBudget ? "bg-red-100" : "bg-emerald-100",
      iconColor: overBudget ? "text-red-500" : "text-emerald-600",
      highlight: overBudget ? "text-red-600" : "text-emerald-600",
    },
    {
      label: "CO₂ saved vs grid",
      value: `${(totalActual * 0.00082).toFixed(1)} t`,
      icon: Leaf,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Welcome bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Energy Dashboard</h2>
          <p className="text-gray-500 text-sm mt-0.5">
            {profile.location} · {profile.annualKwh.toLocaleString()} kWh/yr target
          </p>
        </div>
        {overBudget && (
          <div className="flex items-center gap-2 bg-red-50 text-red-700 border border-red-200 px-4 py-2 rounded-xl text-sm font-medium">
            <AlertTriangle className="w-4 h-4" /> Above target usage
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statsCards.map((card) => (
          <div key={card.label} className="bg-white rounded-2xl border border-gray-200 p-5">
            <div className={`${card.iconBg} p-2 rounded-xl inline-flex mb-3`}>
              <card.icon className={`w-5 h-5 ${card.iconColor}`} />
            </div>
            <div className={`text-2xl font-bold mb-0.5 ${card.highlight || "text-gray-900"}`}>
              {card.value}
            </div>
            <div className="text-sm text-gray-500">{card.label}</div>
          </div>
        ))}
      </div>

      {/* Usage chart */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-gray-900">Usage vs Target</h3>
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
            {PERIOD_TABS.map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-all ${
                  period === p ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {p === "daily" ? "Daily (30d)" : p === "weekly" ? "Weekly (12w)" : "Monthly"}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 mb-4 text-sm">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
            Actual usage
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-gray-300 inline-block" />
            Expected
          </span>
        </div>

        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data} margin={{ top: 5, right: 0, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expectedGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9ca3af" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#9ca3af" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              tickLine={false}
              axisLine={false}
              interval={period === "daily" ? 4 : 0}
            />
            <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="expected"
              name="Expected"
              stroke="#d1d5db"
              strokeWidth={2}
              strokeDasharray="4 4"
              fill="url(#expectedGrad)"
            />
            <Area
              type="monotone"
              dataKey="actual"
              name="Actual"
              stroke="#10b981"
              strokeWidth={2.5}
              fill="url(#actualGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Live market price + insights */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Live price curve */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-1">Today's Market Price</h3>
          <p className="text-sm text-gray-500 mb-4">R/kWh throughout the day</p>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={marketPrices} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: "#9ca3af" }} tickLine={false} axisLine={false} />
              <YAxis domain={[1.0, 2.1]} tick={{ fontSize: 10, fill: "#9ca3af" }} tickLine={false} axisLine={false} />
              <Tooltip formatter={(v) => [`R${v}`, "Price"]} />
              <Area type="monotone" dataKey="price" stroke="#6366f1" strokeWidth={2} fill="url(#priceGrad)" />
            </AreaChart>
          </ResponsiveContainer>
          <p className="text-xs text-gray-400 mt-2">
            Tip: shift heavy loads to 02:00–06:00 when prices are lowest.
          </p>
        </div>

        {/* Insights */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-4">Smart Insights</h3>
          <div className="space-y-3">
            {[
              {
                icon: TrendingDown,
                color: "text-emerald-600",
                bg: "bg-emerald-50",
                title: "Off-peak opportunity",
                body: "Moving 20% of load to off-peak hours could save ~R3,800/year at your usage level.",
              },
              {
                icon: Leaf,
                color: "text-emerald-600",
                bg: "bg-emerald-50",
                title: "Renewable sourcing available",
                body: "SunPower Western Cape can supply 100% of your needs at R1.42/kWh — 25% cheaper than Eskom.",
              },
              {
                icon: AlertTriangle,
                color: "text-amber-600",
                bg: "bg-amber-50",
                title: "June–August peak",
                body: "Winter months typically add 15–18% to consumption. Consider demand-side management.",
              },
            ].map((insight) => (
              <div key={insight.title} className={`${insight.bg} rounded-xl p-4`}>
                <div className="flex items-start gap-3">
                  <insight.icon className={`w-4 h-4 mt-0.5 shrink-0 ${insight.color}`} />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{insight.title}</p>
                    <p className="text-sm text-gray-600 mt-0.5">{insight.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

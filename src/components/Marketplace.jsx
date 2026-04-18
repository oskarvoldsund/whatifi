import { useState } from "react";
import { Search, SlidersHorizontal, CheckCircle2, ArrowUpDown, MapPin, Shield } from "lucide-react";
import { suppliers } from "../data/mockData";
import SupplierIcon from "./SupplierIcon";

const TYPES = ["All", "Solar", "Wind", "Hydro", "Grid", "Mixed"];
const badgeColors = {
  green: "bg-emerald-100 text-emerald-700 border-emerald-200",
  blue: "bg-blue-100 text-blue-700 border-blue-200",
  purple: "bg-purple-100 text-purple-700 border-purple-200",
};

export default function Marketplace({ profile }) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [sortBy, setSortBy] = useState("price");
  const [selected, setSelected] = useState(null);

  const annualKwh = profile?.annualKwh || 0;

  const filtered = suppliers
    .filter((s) => {
      const matchSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.type.toLowerCase().includes(search.toLowerCase());
      const matchType = typeFilter === "All" || s.type === typeFilter;
      return matchSearch && matchType;
    })
    .sort((a, b) => {
      if (sortBy === "price") return a.pricePerKwh - b.pricePerKwh;
      if (sortBy === "green") return b.greenScore - a.greenScore;
      if (sortBy === "reliability") return b.reliability - a.reliability;
      return 0;
    });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Electricity Marketplace</h2>
        <p className="text-gray-500 text-sm mt-0.5">
          Compare and connect with Independent Power Producers in the Western Cape.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-48">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search suppliers..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-emerald-500 bg-white"
          />
        </div>

        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
          {TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                typeFilter === t
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm">
          <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-sm text-gray-700 bg-transparent focus:outline-none font-medium"
          >
            <option value="price">Sort: Price</option>
            <option value="green">Sort: Green score</option>
            <option value="reliability">Sort: Reliability</option>
          </select>
        </div>
      </div>

      {/* Supplier grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((s) => {
          const yearlyCost = s.pricePerKwh * annualKwh;
          const isSelected = selected === s.id;
          return (
            <div
              key={s.id}
              className={`bg-white rounded-2xl border-2 p-5 cursor-pointer transition-all hover:shadow-md ${
                isSelected
                  ? "border-emerald-500 shadow-lg shadow-emerald-50"
                  : "border-gray-200"
              }`}
              onClick={() => setSelected(isSelected ? null : s.id)}
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <SupplierIcon type={s.icon} size="lg" />
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-gray-900">{s.name}</h3>
                      {s.badge && (
                        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${badgeColors[s.badgeColor]}`}>
                          {s.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">
                      {s.type} energy
                    </span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-2xl font-bold text-gray-900">R{s.pricePerKwh.toFixed(2)}</div>
                  <div className="text-xs text-gray-400">per kWh</div>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-4">{s.description}</p>

              {/* Scores */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  { label: "Green", value: s.greenScore, color: s.greenScore > 80 ? "bg-emerald-500" : s.greenScore > 50 ? "bg-amber-400" : "bg-red-400" },
                  { label: "Reliability", value: s.reliability, color: s.reliability > 90 ? "bg-emerald-500" : s.reliability > 80 ? "bg-amber-400" : "bg-red-400" },
                ].map(({ label, value, color }) => (
                  <div key={label} className="col-span-1">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>{label}</span>
                      <span className="font-semibold text-gray-700">{value}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full ${color} rounded-full`} style={{ width: `${value}%` }} />
                    </div>
                  </div>
                ))}
                <div className="bg-gray-50 rounded-xl p-2 text-center">
                  <div className="text-xs text-gray-500">Est. annual</div>
                  <div className="text-sm font-bold text-gray-900">
                    {annualKwh
                      ? `R${yearlyCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}`
                      : "—"}
                  </div>
                </div>
              </div>

              {/* Coverage + contract */}
              <div className="flex flex-wrap gap-2 text-xs">
                <div className="flex items-center gap-1 text-gray-500">
                  <MapPin className="w-3 h-3" />
                  {s.coverage.slice(0, 2).join(", ")}
                  {s.coverage.length > 2 && ` +${s.coverage.length - 2} more`}
                </div>
                <div className="flex items-center gap-1 text-gray-500">
                  <Shield className="w-3 h-3" />
                  {s.contractLength}
                </div>
              </div>

              {/* Expanded CTA */}
              {isSelected && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-600 mb-3">
                    Ready to start a bilateral contract with {s.name}? Our brokers will negotiate
                    the best terms on your behalf — no commitment required.
                  </p>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-emerald-600 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Request contract
                    </button>
                    <button className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
                      Learn more
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <SlidersHorizontal className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="font-medium">No suppliers match your filters.</p>
        </div>
      )}

      {/* Market info banner */}
      <div className="mt-8 bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex items-start gap-4">
        <div className="bg-emerald-600 p-2 rounded-xl shrink-0">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <div>
          <h4 className="font-bold text-emerald-900 mb-1">How WhatIfI protects you</h4>
          <p className="text-sm text-emerald-800">
            All suppliers on our platform are NERSA-registered Independent Power Producers. We
            negotiate bilateral electricity contracts on your behalf, handle compliance paperwork,
            and monitor performance throughout your contract — so you can focus on your business.
          </p>
        </div>
      </div>
    </div>
  );
}

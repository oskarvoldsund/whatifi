import { useState } from "react";
import { MapPin, Zap, Building2, ChevronRight, CheckCircle2, TrendingDown } from "lucide-react";
import { suppliers, locations, businessTypes } from "../data/mockData";
import SupplierIcon from "./SupplierIcon";

const badgeColors = {
  green: "bg-emerald-100 text-emerald-700 border-emerald-200",
  blue: "bg-blue-100 text-blue-700 border-blue-200",
  purple: "bg-purple-100 text-purple-700 border-purple-200",
};

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1);
  const [location, setLocation] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [annualKwh, setAnnualKwh] = useState("");
  const [recommended, setRecommended] = useState([]);

  const handleUsageSubmit = () => {
    const kwh = parseInt(annualKwh, 10) || 0;
    const filtered = suppliers
      .filter(
        (s) =>
          kwh >= s.minUsage &&
          kwh <= s.maxUsage &&
          (s.coverage.includes(location) || s.coverage.includes("All Western Cape"))
      )
      .sort((a, b) => a.pricePerKwh - b.pricePerKwh);
    setRecommended(filtered.length > 0 ? filtered : suppliers.slice(0, 3));
    setStep(3);
  };

  const annualCost = (supplier) =>
    supplier.pricePerKwh * (parseInt(annualKwh, 10) || 0);

  const cheapestCost = recommended.length > 0 ? annualCost(recommended[0]) : 0;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-10">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                s < step
                  ? "bg-emerald-600 text-white"
                  : s === step
                  ? "bg-emerald-600 text-white ring-4 ring-emerald-100"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              {s < step ? <CheckCircle2 className="w-4 h-4" /> : s}
            </div>
            <span className={`text-sm font-medium ${s === step ? "text-emerald-700" : "text-gray-400"}`}>
              {s === 1 ? "Location" : s === 2 ? "Usage" : "Recommendations"}
            </span>
            {s < 3 && <div className={`flex-1 h-0.5 ${s < step ? "bg-emerald-400" : "bg-gray-200"}`} />}
          </div>
        ))}
      </div>

      {/* Step 1: Location */}
      {step === 1 && (
        <div>
          <div className="text-center mb-8">
            <div className="inline-flex bg-emerald-100 p-3 rounded-2xl mb-4">
              <MapPin className="w-8 h-8 text-emerald-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Where are you located?</h1>
            <p className="text-gray-500">We use this to show you available suppliers in your area.</p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {locations.map((loc) => (
              <button
                key={loc}
                onClick={() => setLocation(loc)}
                className={`p-4 rounded-xl border-2 text-left font-medium transition-all ${
                  location === loc
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                <MapPin className="w-4 h-4 mb-1 opacity-60" />
                {loc}
              </button>
            ))}
          </div>

          <button
            disabled={!location}
            onClick={() => setStep(2)}
            className="w-full bg-emerald-600 text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-emerald-700 transition-colors"
          >
            Continue <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Step 2: Usage */}
      {step === 2 && (
        <div>
          <div className="text-center mb-8">
            <div className="inline-flex bg-emerald-100 p-3 rounded-2xl mb-4">
              <Zap className="w-8 h-8 text-emerald-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Your energy usage</h1>
            <p className="text-gray-500">
              Tell us about your business and how much electricity you use so we can find the best fit.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Business type
              </label>
              <div className="grid grid-cols-2 gap-2">
                {businessTypes.map((bt) => (
                  <button
                    key={bt.id}
                    onClick={() => setBusinessType(bt.id)}
                    className={`p-3 rounded-xl border-2 text-sm text-left font-medium transition-all ${
                      businessType === bt.id
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <Building2 className="w-4 h-4 mb-1 opacity-50" />
                    {bt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Annual electricity usage (kWh per year)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={annualKwh}
                  onChange={(e) => setAnnualKwh(e.target.value)}
                  placeholder="e.g. 120000"
                  className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none text-gray-900 text-lg"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">
                  kWh/yr
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1.5">
                Tip: check your last electricity bill for your monthly usage and multiply by 12.
              </p>
            </div>

            {/* Quick-pick presets */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Quick estimate</p>
              <div className="flex gap-2 flex-wrap">
                {[
                  { label: "Small office", kwh: 30000 },
                  { label: "Retail store", kwh: 60000 },
                  { label: "Factory (small)", kwh: 200000 },
                  { label: "Household", kwh: 6000 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => setAnnualKwh(String(preset.kwh))}
                    className="px-3 py-1.5 text-xs bg-gray-100 hover:bg-emerald-100 text-gray-600 hover:text-emerald-700 rounded-lg border border-gray-200 hover:border-emerald-300 transition-colors font-medium"
                  >
                    {preset.label} — {preset.kwh.toLocaleString()} kWh
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-8">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-3.5 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors"
            >
              Back
            </button>
            <button
              disabled={!annualKwh || !businessType}
              onClick={handleUsageSubmit}
              className="flex-1 bg-emerald-600 text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-emerald-700 transition-colors"
            >
              Find my suppliers <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Recommendations */}
      {step === 3 && (
        <div>
          <div className="text-center mb-8">
            <div className="inline-flex bg-emerald-100 p-3 rounded-2xl mb-4">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Your recommended suppliers</h1>
            <p className="text-gray-500">
              Based on <span className="font-semibold text-gray-700">{location}</span> and{" "}
              <span className="font-semibold text-gray-700">
                {parseInt(annualKwh).toLocaleString()} kWh/year
              </span>
            </p>
          </div>

          <div className="space-y-3 mb-8">
            {recommended.map((s, i) => {
              const yearlyCost = annualCost(s);
              const saving = yearlyCost - cheapestCost;
              return (
                <div
                  key={s.id}
                  className={`bg-white rounded-2xl border-2 p-5 transition-all ${
                    i === 0 ? "border-emerald-400 shadow-lg shadow-emerald-50" : "border-gray-200"
                  }`}
                >
                  {i === 0 && (
                    <div className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full inline-flex items-center gap-1 mb-3">
                      <TrendingDown className="w-3 h-3" /> Best match for you
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-4">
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
                        <p className="text-sm text-gray-500 mt-0.5">{s.description}</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-2xl font-bold text-gray-900">
                        R{s.pricePerKwh.toFixed(2)}
                      </div>
                      <div className="text-xs text-gray-400">per kWh</div>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                    <div className="bg-gray-50 rounded-xl p-2.5">
                      <div className="text-xs text-gray-500 mb-0.5">Annual cost</div>
                      <div className="font-bold text-gray-900 text-sm">
                        R{yearlyCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-2.5">
                      <div className="text-xs text-gray-500 mb-0.5">Green score</div>
                      <div className={`font-bold text-sm ${s.greenScore > 80 ? "text-emerald-600" : s.greenScore > 50 ? "text-amber-600" : "text-red-500"}`}>
                        {s.greenScore}%
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-2.5">
                      <div className="text-xs text-gray-500 mb-0.5">Reliability</div>
                      <div className={`font-bold text-sm ${s.reliability > 90 ? "text-emerald-600" : s.reliability > 80 ? "text-amber-600" : "text-red-500"}`}>
                        {s.reliability}%
                      </div>
                    </div>
                  </div>

                  {saving > 0 && (
                    <div className="mt-3 text-xs text-amber-700 bg-amber-50 rounded-lg px-3 py-2 border border-amber-200">
                      R{saving.toLocaleString(undefined, { maximumFractionDigits: 0 })} more per year vs cheapest option
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button
            onClick={() => onComplete({ location, annualKwh: parseInt(annualKwh), businessType })}
            className="w-full bg-emerald-600 text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors"
          >
            Go to my dashboard <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

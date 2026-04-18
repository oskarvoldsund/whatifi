export const suppliers = [
  {
    id: 1,
    name: "SunPower Western Cape",
    type: "Solar",
    icon: "solar",
    pricePerKwh: 1.42,
    greenScore: 98,
    reliability: 94,
    minUsage: 0,
    maxUsage: 999999,
    description: "100% renewable solar energy from Stellenbosch-based farms.",
    coverage: ["Cape Town", "Stellenbosch", "Paarl", "Somerset West", "George"],
    contractLength: "12 months",
    badge: "Most Popular",
    badgeColor: "green",
  },
  {
    id: 2,
    name: "WindPath Energy",
    type: "Wind",
    icon: "wind",
    pricePerKwh: 1.38,
    greenScore: 95,
    reliability: 91,
    minUsage: 50000,
    maxUsage: 999999,
    description: "Wind energy from West Coast turbine farms. Best for high-usage businesses.",
    coverage: ["Cape Town", "Langebaan", "Vredenburg", "Saldanha"],
    contractLength: "24 months",
    badge: "Best Price",
    badgeColor: "blue",
  },
  {
    id: 3,
    name: "EskomFlex Direct",
    type: "Grid",
    icon: "grid",
    pricePerKwh: 1.89,
    greenScore: 22,
    reliability: 72,
    minUsage: 0,
    maxUsage: 999999,
    description: "Standard grid supply. Widely available but subject to loadshedding.",
    coverage: ["All Western Cape"],
    contractLength: "Month-to-month",
    badge: null,
    badgeColor: null,
  },
  {
    id: 4,
    name: "HydroSA Power",
    type: "Hydro",
    icon: "hydro",
    pricePerKwh: 1.55,
    greenScore: 88,
    reliability: 97,
    minUsage: 100000,
    maxUsage: 999999,
    description: "Hydroelectric power via long-term bilateral contract. High reliability.",
    coverage: ["Cape Town", "Paarl", "Worcester"],
    contractLength: "36 months",
    badge: "Most Reliable",
    badgeColor: "purple",
  },
  {
    id: 5,
    name: "CityPower Cape",
    type: "Mixed",
    icon: "city",
    pricePerKwh: 1.72,
    greenScore: 45,
    reliability: 83,
    minUsage: 0,
    maxUsage: 50000,
    description: "Municipal supply with partial renewable mix. Good for SMEs.",
    coverage: ["Cape Town Metro"],
    contractLength: "12 months",
    badge: null,
    badgeColor: null,
  },
];

export const locations = [
  "Cape Town",
  "Stellenbosch",
  "Paarl",
  "Somerset West",
  "George",
  "Knysna",
  "Langebaan",
  "Vredenburg",
  "Saldanha",
  "Worcester",
];

export const businessTypes = [
  { id: "factory", label: "Factory / Manufacturer", multiplier: 1.0 },
  { id: "retail", label: "Retail / Shop", multiplier: 0.4 },
  { id: "office", label: "Office / Co-working", multiplier: 0.3 },
  { id: "hospitality", label: "Hotel / Restaurant", multiplier: 0.6 },
  { id: "warehouse", label: "Warehouse / Logistics", multiplier: 0.5 },
  { id: "household", label: "Household", multiplier: 0.15 },
];

// Usage data for the dashboard — kWh by period
export const generateUsageData = (annualKwh) => {
  const dailyAvg = annualKwh / 365;
  const now = new Date();

  const daily = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - 29 + i);
    const variance = 0.7 + Math.random() * 0.6;
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
    return {
      label: d.toLocaleDateString("en-ZA", { day: "numeric", month: "short" }),
      actual: Math.round(dailyAvg * variance * (isWeekend ? 0.6 : 1) * 10) / 10,
      expected: Math.round(dailyAvg * 10) / 10,
    };
  });

  const weekly = Array.from({ length: 12 }, (_, i) => {
    const weekKwh = dailyAvg * 7;
    const variance = 0.8 + Math.random() * 0.4;
    return {
      label: `W${i + 1}`,
      actual: Math.round(weekKwh * variance * 10) / 10,
      expected: Math.round(weekKwh * 10) / 10,
    };
  });

  const monthly = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ].map((month, i) => {
    const days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][i];
    const seasonalFactor = [1.05, 1.0, 0.98, 1.02, 1.08, 1.15, 1.18, 1.12, 1.05, 0.99, 0.97, 1.03][i];
    const variance = 0.9 + Math.random() * 0.2;
    return {
      label: month,
      actual: Math.round(dailyAvg * days * seasonalFactor * variance * 10) / 10,
      expected: Math.round(dailyAvg * days * seasonalFactor * 10) / 10,
    };
  });

  return { daily, weekly, monthly };
};

export const marketPrices = [
  { time: "00:00", price: 1.28 },
  { time: "02:00", price: 1.19 },
  { time: "04:00", price: 1.15 },
  { time: "06:00", price: 1.42 },
  { time: "08:00", price: 1.78 },
  { time: "10:00", price: 1.65 },
  { time: "12:00", price: 1.55 },
  { time: "14:00", price: 1.48 },
  { time: "16:00", price: 1.72 },
  { time: "18:00", price: 1.95 },
  { time: "20:00", price: 1.68 },
  { time: "22:00", price: 1.39 },
];

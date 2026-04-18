import { Sun, Wind, Zap, Droplets, Building2 } from "lucide-react";

const iconMap = {
  solar: { Icon: Sun, bg: "bg-amber-100", color: "text-amber-600" },
  wind: { Icon: Wind, bg: "bg-sky-100", color: "text-sky-600" },
  grid: { Icon: Zap, bg: "bg-gray-100", color: "text-gray-500" },
  hydro: { Icon: Droplets, bg: "bg-blue-100", color: "text-blue-600" },
  city: { Icon: Building2, bg: "bg-purple-100", color: "text-purple-600" },
};

export default function SupplierIcon({ type, size = "md" }) {
  const { Icon, bg, color } = iconMap[type] || iconMap.grid;
  const sizeClass = size === "lg" ? "p-3" : "p-2";
  const iconSize = size === "lg" ? "w-6 h-6" : "w-5 h-5";
  return (
    <div className={`${sizeClass} ${bg} rounded-xl`}>
      <Icon className={`${iconSize} ${color}`} />
    </div>
  );
}

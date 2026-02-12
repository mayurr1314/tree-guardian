import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: string;
  variant?: "default" | "nature" | "gold" | "danger";
}

const variantStyles = {
  default: "bg-card shadow-card",
  nature: "gradient-nature text-primary-foreground",
  gold: "gradient-gold text-accent-foreground",
  danger: "gradient-danger text-destructive-foreground",
};

const StatsCard = ({ icon: Icon, label, value, trend, variant = "default" }: StatsCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl p-4 ${variantStyles[variant]}`}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
          variant === "default" ? "bg-secondary" : "bg-white/20"
        }`}>
          <Icon className="w-4 h-4" />
        </div>
        {trend && (
          <span className={`text-xs font-medium ml-auto ${
            variant === "default" ? "text-primary" : ""
          }`}>
            {trend}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className={`text-xs mt-0.5 ${
        variant === "default" ? "text-muted-foreground" : "opacity-80"
      }`}>
        {label}
      </p>
    </motion.div>
  );
};

export default StatsCard;

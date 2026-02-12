import type { RiskLevel } from "@/lib/data";

const styles = {
  Low: "bg-risk-healthy text-primary-foreground",
  Medium: "bg-risk-warning text-accent-foreground",
  High: "bg-risk-critical text-destructive-foreground",
};

const RiskBadge = ({ level }: { level: RiskLevel }) => (
  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${styles[level]}`}>
    {level === "High" && "🚨 "}{level} Risk
  </span>
);

export default RiskBadge;

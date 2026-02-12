import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Droplets, Leaf, MapPin, ChevronRight } from "lucide-react";
import type { Tree } from "@/lib/data";

const riskColors = {
  Low: "bg-risk-healthy",
  Medium: "bg-risk-warning",
  High: "bg-risk-critical",
};

const healthIcons = {
  Healthy: "🌿",
  "Needs Care": "⚠️",
  Critical: "🚨",
};

const TreeCard = ({ tree }: { tree: Tree }) => {
  const navigate = useNavigate();

  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigate(`/tree/${tree.id}`)}
      className="w-full bg-card rounded-2xl p-4 shadow-card text-left flex items-center gap-3"
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${
        tree.riskLevel === "High" ? "bg-destructive/10" : tree.riskLevel === "Medium" ? "bg-accent/10" : "bg-secondary"
      }`}>
        {healthIcons[tree.healthStatus]}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-sm text-foreground truncate">{tree.species}</h3>
          <span className={`w-2 h-2 rounded-full flex-shrink-0 ${riskColors[tree.riskLevel]}`} />
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <MapPin className="w-3 h-3 text-muted-foreground flex-shrink-0" />
          <p className="text-xs text-muted-foreground truncate">{tree.address}</p>
        </div>
        <div className="flex items-center gap-3 mt-1.5">
          {tree.lastWatered && (
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <Droplets className="w-3 h-3 text-primary" />
              {new Date(tree.lastWatered).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
            </span>
          )}
          {tree.lastFertilized && (
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <Leaf className="w-3 h-3 text-accent" />
              {new Date(tree.lastFertilized).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
            </span>
          )}
        </div>
      </div>

      <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
    </motion.button>
  );
};

export default TreeCard;

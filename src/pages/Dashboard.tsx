import { motion } from "framer-motion";
import { TreePine, AlertTriangle, Flame, TrendingUp, Bell, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppShell from "@/components/AppShell";
import StatsCard from "@/components/StatsCard";
import TreeCard from "@/components/TreeCard";
import { useUser } from "@/contexts/UserContext";
import { MOCK_TREES } from "@/lib/data";

const Dashboard = () => {
  const navigate = useNavigate();
  const { currentUser } = useUser();
  const role = currentUser?.role || localStorage.getItem("scanGrowRole") || "caretaker";
  const userName = currentUser?.name || "User";
  const userPoints = currentUser?.points || 0;
  const userStreak = currentUser?.activityStreak || 0;
  const userBadges = currentUser?.badges || [];
  const highRiskTrees = MOCK_TREES.filter((t) => t.riskLevel === "High");

  return (
    <AppShell>
      {/* Header */}
      <div className="gradient-hero px-5 pt-12 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-primary-foreground/70 text-sm font-medium">Welcome back 👋</p>
            <h1 className="text-xl font-bold text-primary-foreground">{userName}</h1>
          </div>
          <button className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center relative">
            <Bell className="w-5 h-5 text-primary-foreground" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-risk-critical rounded-full text-[9px] font-bold text-destructive-foreground flex items-center justify-center">
              2
            </span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatsCard icon={TreePine} label="Total Trees" value={MOCK_TREES.length} trend="+2 this week" />
          <StatsCard icon={AlertTriangle} label="High Risk" value={highRiskTrees.length} variant="danger" />
          <StatsCard icon={TrendingUp} label="Points" value={userPoints.toLocaleString()} variant="gold" />
          <StatsCard icon={Flame} label="Day Streak" value={userStreak} trend="🔥 Keep going!" />
        </div>
      </div>

      <div className="px-5 mt-6 space-y-5">
        {/* High Risk Section */}
        {highRiskTrees.length > 0 && (
          <section>
            <h2 className="font-bold text-foreground mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-risk-critical animate-pulse" />
              Priority Attention
            </h2>
            <div className="space-y-3">
              {highRiskTrees.map((tree) => (
                <TreeCard key={tree.id} tree={tree} />
              ))}
            </div>
          </section>
        )}

        {/* Recent Trees */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-foreground">Your Trees</h2>
            <button
              onClick={() => navigate("/trees")}
              className="text-xs font-semibold text-primary"
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {MOCK_TREES.slice(0, 3).map((tree) => (
              <TreeCard key={tree.id} tree={tree} />
            ))}
          </div>
        </section>

        {/* Badges */}
        <section>
          <h2 className="font-bold text-foreground mb-3">Your Badges</h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {userBadges.length > 0 ? (
              userBadges.map((badgeId) => {
                const badge = { "tree-guardian": { icon: "🛡️", name: "Tree Guardian" }, "water-warrior": { icon: "💧", name: "Water Warrior" }, "green-streak": { icon: "🔥", name: "Green Streak" }, "eco-hero": { icon: "🌍", name: "Eco Hero" }, "first-report": { icon: "📢", name: "First Reporter" } }[badgeId];
                return badge ? (
                  <div key={badgeId} className="flex-shrink-0 bg-card rounded-2xl p-3 shadow-card text-center min-w-[80px]">
                    <span className="text-2xl">{badge.icon}</span>
                    <p className="text-[10px] font-semibold text-foreground mt-1">{badge.name}</p>
                  </div>
                ) : null;
              })
            ) : (
              <p className="text-xs text-muted-foreground">Start maintaining trees to earn badges!</p>
            )}
          </div>
        </section>
      </div>

      {/* FAB for caretaker */}
      {role === "caretaker" && (
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate("/register-tree")}
          className="fixed bottom-24 right-5 w-14 h-14 rounded-2xl gradient-nature shadow-elevated flex items-center justify-center z-40"
        >
          <Plus className="w-6 h-6 text-primary-foreground" />
        </motion.button>
      )}
    </AppShell>
  );
};

export default Dashboard;

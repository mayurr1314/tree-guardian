import { motion } from "framer-motion";
import { Trophy, Medal, Crown, Star } from "lucide-react";
import AppShell from "@/components/AppShell";
import { MOCK_LEADERBOARD } from "@/lib/data";

const rankIcons = ["👑", "🥈", "🥉"];

const LeaderboardPage = () => {
  const sorted = [...MOCK_LEADERBOARD].sort((a, b) => b.points - a.points);

  return (
    <AppShell>
      <div className="px-5 pt-12">
        <h1 className="text-xl font-bold text-foreground mb-1">Leaderboard</h1>
        <p className="text-sm text-muted-foreground mb-6">Top contributors this season</p>

        {/* Top 3 Podium */}
        <div className="flex items-end justify-center gap-3 mb-8">
          {[1, 0, 2].map((idx) => {
            const user = sorted[idx];
            if (!user) return null;
            const isFirst = idx === 0;
            return (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15 }}
                className={`flex flex-col items-center ${isFirst ? "order-1" : idx === 1 ? "order-0" : "order-2"}`}
              >
                <span className="text-2xl mb-1">{rankIcons[idx]}</span>
                <div className={`rounded-2xl flex items-center justify-center font-bold text-primary-foreground mb-1 ${
                  isFirst ? "w-16 h-16 gradient-nature shadow-glow text-lg" : "w-12 h-12 bg-secondary text-secondary-foreground text-sm"
                }`}>
                  {user.name.charAt(0)}
                </div>
                <p className="text-xs font-semibold text-foreground text-center max-w-[80px] truncate">{user.name}</p>
                <p className={`text-xs font-bold ${isFirst ? "text-primary" : "text-muted-foreground"}`}>
                  {user.points.toLocaleString()} pts
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Full List */}
        <div className="space-y-2">
          {sorted.map((user, i) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-xl p-3 shadow-card flex items-center gap-3"
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                i < 3 ? "gradient-nature text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}>
                {i + 1}
              </div>
              <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center font-bold text-secondary-foreground text-sm">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{user.name}</p>
                <p className="text-[10px] text-muted-foreground capitalize">{user.role} · 🔥 {user.activityStreak} day streak</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-primary">{user.points.toLocaleString()}</p>
                <p className="text-[10px] text-muted-foreground">points</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AppShell>
  );
};

export default LeaderboardPage;

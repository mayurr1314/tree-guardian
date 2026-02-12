import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users, TreePine, Trophy, AlertTriangle, Activity, FileText,
  LogOut, Search, ChevronRight, Eye, Flame, TrendingUp, Shield
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import StatsCard from "@/components/StatsCard";
import RiskBadge from "@/components/RiskBadge";
import {
  MOCK_TREES, MOCK_LEADERBOARD, MOCK_LOGS, MOCK_REPORTS, BADGES,
  type User, type Tree
} from "@/lib/data";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [userSearch, setUserSearch] = useState("");
  const [treeSearch, setTreeSearch] = useState("");

  const totalUsers = MOCK_LEADERBOARD.length;
  const totalTrees = MOCK_TREES.length;
  const highRiskTrees = MOCK_TREES.filter((t) => t.riskLevel === "High");
  const pendingReports = MOCK_REPORTS.filter((r) => r.status === "Pending");
  const totalActivities = MOCK_LOGS.length + MOCK_REPORTS.length;

  const filteredUsers = MOCK_LEADERBOARD.filter((u) =>
    u.name.toLowerCase().includes(userSearch.toLowerCase())
  );

  const filteredTrees = MOCK_TREES.filter((t) =>
    t.species.toLowerCase().includes(treeSearch.toLowerCase()) ||
    t.address.toLowerCase().includes(treeSearch.toLowerCase())
  );

  const handleLogout = () => {
    localStorage.removeItem("scanGrowRole");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="gradient-hero px-5 pt-12 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="text-primary-foreground/70 text-xs font-medium">Admin Panel</p>
              <h1 className="text-lg font-bold text-primary-foreground">Scan Grow Control</h1>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center"
          >
            <LogOut className="w-5 h-5 text-primary-foreground" />
          </button>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 gap-3">
          <StatsCard icon={Users} label="Total Users" value={totalUsers} />
          <StatsCard icon={TreePine} label="Total Trees" value={totalTrees} trend={`${highRiskTrees.length} at risk`} />
          <StatsCard icon={AlertTriangle} label="Pending Reports" value={pendingReports.length} variant="danger" />
          <StatsCard icon={Activity} label="Total Activities" value={totalActivities} variant="gold" />
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 mt-6 pb-8">
        <Tabs defaultValue="users" className="w-full">
          <TabsList className="w-full grid grid-cols-4 mb-5 bg-card rounded-2xl p-1 shadow-card h-auto">
            <TabsTrigger value="users" className="text-xs py-2.5 rounded-xl data-[state=active]:gradient-nature data-[state=active]:text-primary-foreground data-[state=active]:shadow-card">
              Users
            </TabsTrigger>
            <TabsTrigger value="trees" className="text-xs py-2.5 rounded-xl data-[state=active]:gradient-nature data-[state=active]:text-primary-foreground data-[state=active]:shadow-card">
              Trees
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="text-xs py-2.5 rounded-xl data-[state=active]:gradient-nature data-[state=active]:text-primary-foreground data-[state=active]:shadow-card">
              Ranks
            </TabsTrigger>
            <TabsTrigger value="activity" className="text-xs py-2.5 rounded-xl data-[state=active]:gradient-nature data-[state=active]:text-primary-foreground data-[state=active]:shadow-card">
              Activity
            </TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search users..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-card rounded-xl border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="space-y-2">
              {filteredUsers.map((user, i) => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card rounded-xl p-4 shadow-card flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-secondary-foreground text-sm">
                    {user.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{user.name}</p>
                    <p className="text-[10px] text-muted-foreground capitalize">
                      {user.role} · {user.assignedTrees.length} trees · 🔥 {user.activityStreak} streak
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-primary">{user.points.toLocaleString()}</p>
                    <p className="text-[10px] text-muted-foreground">points</p>
                  </div>
                </motion.div>
              ))}
              {filteredUsers.length === 0 && (
                <p className="text-center text-sm text-muted-foreground py-8">No users found</p>
              )}
            </div>
          </TabsContent>

          {/* Trees Tab */}
          <TabsContent value="trees">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search trees..."
                value={treeSearch}
                onChange={(e) => setTreeSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-card rounded-xl border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="space-y-2">
              {filteredTrees.map((tree, i) => (
                <motion.div
                  key={tree.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => navigate(`/tree/${tree.id}`)}
                  className="bg-card rounded-xl p-4 shadow-card flex items-center gap-3 cursor-pointer active:scale-[0.98] transition-transform"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    tree.riskLevel === "High" ? "bg-risk-critical/10" :
                    tree.riskLevel === "Medium" ? "bg-risk-warning/10" : "bg-risk-healthy/10"
                  }`}>
                    <TreePine className={`w-5 h-5 ${
                      tree.riskLevel === "High" ? "text-risk-critical" :
                      tree.riskLevel === "Medium" ? "text-risk-warning" : "text-risk-healthy"
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{tree.species}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{tree.address}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <RiskBadge level={tree.riskLevel} />
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </motion.div>
              ))}
              {filteredTrees.length === 0 && (
                <p className="text-center text-sm text-muted-foreground py-8">No trees found</p>
              )}
            </div>
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard">
            {/* Top 3 Podium */}
            <div className="flex items-end justify-center gap-3 mb-6">
              {[1, 0, 2].map((idx) => {
                const sorted = [...MOCK_LEADERBOARD].sort((a, b) => b.points - a.points);
                const user = sorted[idx];
                if (!user) return null;
                const isFirst = idx === 0;
                const rankIcons = ["👑", "🥈", "🥉"];
                return (
                  <div
                    key={user.id}
                    className={`flex flex-col items-center ${isFirst ? "order-1" : idx === 1 ? "order-0" : "order-2"}`}
                  >
                    <span className="text-xl mb-1">{rankIcons[idx]}</span>
                    <div className={`rounded-2xl flex items-center justify-center font-bold text-primary-foreground mb-1 ${
                      isFirst ? "w-14 h-14 gradient-nature shadow-glow text-lg" : "w-11 h-11 bg-secondary text-secondary-foreground text-sm"
                    }`}>
                      {user.name.charAt(0)}
                    </div>
                    <p className="text-[10px] font-semibold text-foreground text-center max-w-[70px] truncate">{user.name}</p>
                    <p className={`text-[10px] font-bold ${isFirst ? "text-primary" : "text-muted-foreground"}`}>
                      {user.points.toLocaleString()} pts
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="space-y-2">
              {[...MOCK_LEADERBOARD].sort((a, b) => b.points - a.points).map((user, i) => (
                <div key={user.id} className="bg-card rounded-xl p-3 shadow-card flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                    i < 3 ? "gradient-nature text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}>
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{user.name}</p>
                    <p className="text-[10px] text-muted-foreground capitalize">{user.role}</p>
                  </div>
                  <p className="text-sm font-bold text-primary">{user.points.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity">
            <h3 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" /> Maintenance Logs
            </h3>
            <div className="space-y-2 mb-6">
              {MOCK_LOGS.map((log) => {
                const tree = MOCK_TREES.find((t) => t.id === log.treeId);
                return (
                  <div key={log.id} className="bg-card rounded-xl p-3 shadow-card flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      log.type === "Water" ? "bg-blue-50 dark:bg-blue-950" : "bg-amber-50 dark:bg-amber-950"
                    }`}>
                      <span className="text-lg">{log.type === "Water" ? "💧" : "🌿"}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground">{log.type}</p>
                      <p className="text-[10px] text-muted-foreground truncate">
                        {tree?.species || log.treeId} · {new Date(log.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                    <p className="text-[10px] text-muted-foreground">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                );
              })}
              {MOCK_LOGS.length === 0 && (
                <p className="text-center text-sm text-muted-foreground py-4">No maintenance logs</p>
              )}
            </div>

            <h3 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-destructive" /> Issue Reports
            </h3>
            <div className="space-y-2">
              {MOCK_REPORTS.map((report) => {
                const tree = MOCK_TREES.find((t) => t.id === report.treeId);
                const reporter = MOCK_LEADERBOARD.find((u) => u.id === report.reportedBy);
                return (
                  <div key={report.id} className="bg-card rounded-xl p-3 shadow-card flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-destructive/10 flex items-center justify-center">
                      <span className="text-lg">🚨</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground">{report.reportType}</p>
                      <p className="text-[10px] text-muted-foreground truncate">
                        {tree?.species || report.treeId} · by {reporter?.name || report.reportedBy}
                      </p>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-1 rounded-full ${
                      report.status === "Pending"
                        ? "bg-risk-warning/10 text-risk-warning"
                        : "bg-risk-healthy/10 text-risk-healthy"
                    }`}>
                      {report.status}
                    </span>
                  </div>
                );
              })}
              {MOCK_REPORTS.length === 0 && (
                <p className="text-center text-sm text-muted-foreground py-4">No reports</p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;

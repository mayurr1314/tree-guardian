import { TreePine, Trophy, Flame, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppShell from "@/components/AppShell";
import { useUser } from "@/contexts/UserContext";
import { BADGES } from "@/lib/data";

const ProfilePage = () => {
  const navigate = useNavigate();
  const { currentUser, logout } = useUser();
  const role = currentUser?.role || localStorage.getItem("scanGrowRole") || "caretaker";
  const userName = currentUser?.name || "User";
  const userPoints = currentUser?.points || 0;
  const userStreak = currentUser?.activityStreak || 0;
  const userBadges = currentUser?.badges || [];
  const userTrees = currentUser?.assignedTrees || [];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <AppShell>
      <div className="px-5 pt-12">
        {/* Avatar & Info */}
        <div className="text-center mb-6">
          <div className="w-20 h-20 rounded-3xl gradient-nature shadow-glow flex items-center justify-center mx-auto mb-3">
            <span className="text-3xl font-bold text-primary-foreground">{userName.charAt(0)}</span>
          </div>
          <h1 className="text-lg font-bold text-foreground">{userName}</h1>
          <p className="text-sm text-muted-foreground capitalize">{role}</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-card rounded-2xl p-3 shadow-card text-center">
            <TreePine className="w-5 h-5 text-primary mx-auto mb-1" />
            <p className="text-lg font-bold text-foreground">{userTrees.length}</p>
            <p className="text-[10px] text-muted-foreground">Trees</p>
          </div>
          <div className="bg-card rounded-2xl p-3 shadow-card text-center">
            <Trophy className="w-5 h-5 text-accent mx-auto mb-1" />
            <p className="text-lg font-bold text-foreground">{userPoints.toLocaleString()}</p>
            <p className="text-[10px] text-muted-foreground">Points</p>
          </div>
          <div className="bg-card rounded-2xl p-3 shadow-card text-center">
            <Flame className="w-5 h-5 text-destructive mx-auto mb-1" />
            <p className="text-lg font-bold text-foreground">{userStreak}</p>
            <p className="text-[10px] text-muted-foreground">Streak</p>
          </div>
        </div>

        {/* Badges */}
        <section className="mb-6">
          <h2 className="font-bold text-foreground mb-3">Earned Badges</h2>
          <div className="space-y-2">
            {BADGES.map((badge) => {
              const earned = userBadges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`bg-card rounded-xl p-3 shadow-card flex items-center gap-3 ${!earned ? "opacity-40" : ""}`}
                >
                  <span className="text-2xl">{badge.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground">{badge.name}</p>
                    <p className="text-[10px] text-muted-foreground">{badge.description}</p>
                  </div>
                  {earned && <span className="text-xs text-primary font-semibold">Earned ✓</span>}
                </div>
              );
            })}
          </div>
        </section>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full py-3 rounded-2xl bg-destructive/10 text-destructive font-semibold text-sm flex items-center justify-center gap-2"
        >
          <LogOut className="w-4 h-4" /> Switch Role / Logout
        </button>
      </div>
    </AppShell>
  );
};

export default ProfilePage;

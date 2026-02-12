import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { Home, TreePine, ScanLine, Trophy, User } from "lucide-react";

const navItems = [
  { path: "/dashboard", icon: Home, label: "Home" },
  { path: "/trees", icon: TreePine, label: "Trees" },
  { path: "/scan", icon: ScanLine, label: "Scan" },
  { path: "/leaderboard", icon: Trophy, label: "Rank" },
  { path: "/profile", icon: User, label: "Profile" },
];

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-xl border-t border-border safe-area-bottom">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const isScan = item.path === "/scan";

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`relative flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl transition-colors ${
                isScan ? "" : isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {isScan ? (
                <div className="relative -mt-5">
                  <div className="w-14 h-14 rounded-2xl gradient-nature flex items-center justify-center shadow-elevated animate-pulse-glow">
                    <ScanLine className="w-6 h-6 text-primary-foreground" />
                  </div>
                </div>
              ) : (
                <>
                  <item.icon className="w-5 h-5" />
                  <span className="text-[10px] font-medium">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -top-0.5 w-6 h-0.5 rounded-full bg-primary"
                    />
                  )}
                </>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { TreePine, Users, Leaf, Shield, LogIn } from "lucide-react";

const LoginPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[60vh] gradient-hero rounded-b-[3rem] opacity-90" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center mb-10"
      >
        <div className="w-20 h-20 rounded-3xl gradient-nature shadow-glow flex items-center justify-center mx-auto mb-5">
          <Leaf className="w-10 h-10 text-primary-foreground" />
        </div>
        <h1 className="text-3xl font-extrabold text-primary-foreground tracking-tight">
          Scan Grow
        </h1>
        <p className="text-primary-foreground/80 text-sm mt-1 font-medium">
          Urban Tree QR Monitoring
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 w-full max-w-sm space-y-3"
      >
        <p className="text-center text-foreground font-semibold text-lg mb-2">Get Started</p>

        {/* Caretaker */}
        <div className="bg-card rounded-2xl border-2 border-border shadow-card overflow-hidden">
          <button
            onClick={() => navigate("/signup/caretaker")}
            className="w-full p-4 flex items-center gap-4 hover:bg-secondary transition-all"
          >
            <div className="w-12 h-12 rounded-xl gradient-nature flex items-center justify-center">
              <TreePine className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="text-left flex-1">
              <p className="font-bold text-foreground">NGO / Caretaker</p>
              <p className="text-xs text-muted-foreground">New? Sign up with org details</p>
            </div>
          </button>
          <button
            onClick={() => navigate("/login/caretaker")}
            className="w-full px-4 py-2.5 border-t border-border flex items-center justify-center gap-2 text-primary font-semibold text-sm hover:bg-secondary transition-all"
          >
            <LogIn className="w-4 h-4" /> Already have an account? Login
          </button>
        </div>

        {/* Citizen */}
        <div className="bg-card rounded-2xl border-2 border-border shadow-card overflow-hidden">
          <button
            onClick={() => navigate("/signup/citizen")}
            className="w-full p-4 flex items-center gap-4 hover:bg-secondary transition-all"
          >
            <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center">
              <Users className="w-6 h-6 text-accent-foreground" />
            </div>
            <div className="text-left flex-1">
              <p className="font-bold text-foreground">Volunteer / Citizen</p>
              <p className="text-xs text-muted-foreground">New? Sign up with mobile & email</p>
            </div>
          </button>
          <button
            onClick={() => navigate("/login/citizen")}
            className="w-full px-4 py-2.5 border-t border-border flex items-center justify-center gap-2 text-primary font-semibold text-sm hover:bg-secondary transition-all"
          >
            <LogIn className="w-4 h-4" /> Already have an account? Login
          </button>
        </div>

        {/* Admin */}
        <button
          onClick={() => navigate("/login/admin")}
          className="w-full p-4 rounded-2xl border-2 border-border bg-card shadow-card transition-all flex items-center gap-4 hover:border-primary hover:bg-secondary"
        >
          <div className="w-12 h-12 rounded-xl gradient-danger flex items-center justify-center">
            <Shield className="w-6 h-6 text-destructive-foreground" />
          </div>
          <div className="text-left">
            <p className="font-bold text-foreground">Admin</p>
            <p className="text-xs text-muted-foreground">Login only – no signup available</p>
          </div>
        </button>
      </motion.div>

      <p className="relative z-10 text-xs text-muted-foreground mt-8">
        Growing greener cities, one tree at a time 🌱
      </p>
    </div>
  );
};

export default LoginPage;

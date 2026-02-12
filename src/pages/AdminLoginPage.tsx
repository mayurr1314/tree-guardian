import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Shield, IdCard, Lock, Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/contexts/UserContext";

const MOCK_ADMIN = {
  employeeId: "ADM-001",
  password: "admin123",
  name: "Rajesh Verma",
  designation: "System Administrator",
};

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    employeeId: "",
    password: "",
  });

  const { login } = useUser();

  const handleLogin = () => {
    if (!form.employeeId || !form.password) {
      toast({ title: "Missing fields", description: "Please enter Employee ID and Password.", variant: "destructive" });
      return;
    }
    if (form.employeeId === MOCK_ADMIN.employeeId && form.password === MOCK_ADMIN.password) {
      login({ name: MOCK_ADMIN.name, role: "admin" });
      toast({ title: "Welcome, Admin", description: `Logged in as ${MOCK_ADMIN.name}` });
      navigate("/admin");
    } else {
      toast({ title: "Login Failed", description: "Invalid Employee ID or Password.", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="gradient-hero px-6 pt-12 pb-8 rounded-b-[2rem]">
        <button onClick={() => navigate("/")} className="flex items-center gap-1 text-primary-foreground/80 mb-4">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back</span>
        </button>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl gradient-danger shadow-glow flex items-center justify-center">
            <Shield className="w-6 h-6 text-destructive-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary-foreground">Admin Login</h1>
            <p className="text-primary-foreground/70 text-xs">Authorized personnel only</p>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex-1 px-6 py-8 space-y-5"
      >
        <div className="bg-card rounded-2xl p-5 shadow-card border border-border space-y-5">
          <div className="text-center space-y-1 pb-2">
            <div className="w-14 h-14 rounded-2xl gradient-danger flex items-center justify-center mx-auto mb-3">
              <Lock className="w-7 h-7 text-destructive-foreground" />
            </div>
            <h2 className="font-bold text-foreground text-lg">Secure Login</h2>
            <p className="text-muted-foreground text-xs">No signup available – admin credentials are provided by the system.</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="employeeId">
                <span className="flex items-center gap-1.5"><IdCard className="w-4 h-4" /> Employee ID *</span>
              </Label>
              <Input
                id="employeeId"
                placeholder="e.g. ADM-001"
                value={form.employeeId}
                onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">
                <span className="flex items-center gap-1.5"><Lock className="w-4 h-4" /> Password *</span>
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <Button className="w-full py-6 rounded-2xl font-bold text-base gradient-danger text-destructive-foreground" onClick={handleLogin}>
            Login as Admin
          </Button>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          Contact your system administrator if you don't have credentials.
        </p>
      </motion.div>
    </div>
  );
};

export default AdminLoginPage;

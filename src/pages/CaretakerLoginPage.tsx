import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, TreePine, IdCard, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useUser, findUserForLogin } from "@/contexts/UserContext";

const CaretakerLoginPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login } = useUser();
  const [identifier, setIdentifier] = useState("");

  const handleLogin = () => {
    if (!identifier.trim()) {
      toast({ title: "Required", description: "Enter your name, email, or Caretaker ID.", variant: "destructive" });
      return;
    }

    const user = findUserForLogin(identifier.trim(), "caretaker");
    if (user) {
      login(user);
      toast({ title: `Welcome back, ${user.name}!`, description: "Logged in successfully." });
      navigate("/dashboard");
    } else {
      toast({ title: "Not found", description: "No caretaker account found. Please sign up first.", variant: "destructive" });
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
          <div className="w-12 h-12 rounded-xl gradient-nature shadow-glow flex items-center justify-center">
            <TreePine className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary-foreground">Caretaker Login</h1>
            <p className="text-primary-foreground/70 text-xs">Welcome back to Scan Grow</p>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 px-6 py-8 space-y-6"
      >
        <div className="flex items-center gap-2 mb-2">
          <User className="w-5 h-5 text-primary" />
          <h2 className="font-bold text-foreground text-lg">Login to your account</h2>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="identifier">
              <span className="flex items-center gap-1.5"><IdCard className="w-4 h-4" /> Name, Email, or Caretaker ID *</span>
            </Label>
            <Input
              id="identifier"
              placeholder="e.g. Priya Sharma or CRT-2024-001"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />
          </div>
        </div>

        <Button className="w-full py-6 rounded-2xl font-bold text-base gradient-nature text-primary-foreground" onClick={handleLogin}>
          Login
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <button onClick={() => navigate("/signup/caretaker")} className="text-primary font-semibold">
            Sign Up
          </button>
        </p>
      </motion.div>
    </div>
  );
};

export default CaretakerLoginPage;

import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, TreePine, User, Building2, IdCard } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/contexts/UserContext";

const CaretakerSignupPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState<1 | 2>(1);

  const [personal, setPersonal] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });

  const [org, setOrg] = useState({
    organizationName: "",
    organizationType: "",
    caretakerId: "",
    designation: "",
  });

  const { login } = useUser();

  const handleSignup = () => {
    if (!org.caretakerId || !org.organizationName) {
      toast({ title: "Missing fields", description: "Please fill all required fields.", variant: "destructive" });
      return;
    }
    login({ name: personal.fullName, role: "caretaker", ...personal, ...org });
    toast({ title: "Welcome!", description: "Account created successfully." });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="gradient-hero px-6 pt-12 pb-8 rounded-b-[2rem]">
        <button onClick={() => (step === 2 ? setStep(1) : navigate("/"))} className="flex items-center gap-1 text-primary-foreground/80 mb-4">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back</span>
        </button>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl gradient-nature shadow-glow flex items-center justify-center">
            <TreePine className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary-foreground">NGO / Caretaker Signup</h1>
            <p className="text-primary-foreground/70 text-xs">Step {step} of 2</p>
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? "bg-primary-foreground" : "bg-primary-foreground/30"}`} />
          <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? "bg-primary-foreground" : "bg-primary-foreground/30"}`} />
        </div>
      </div>

      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="flex-1 px-6 py-6 space-y-5"
      >
        {step === 1 ? (
          <>
            <div className="flex items-center gap-2 mb-2">
              <User className="w-5 h-5 text-primary" />
              <h2 className="font-bold text-foreground text-lg">Personal Information</h2>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input id="fullName" placeholder="Enter your full name" value={personal.fullName} onChange={(e) => setPersonal({ ...personal, fullName: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email Address *</Label>
                <Input id="email" type="email" placeholder="you@example.com" value={personal.email} onChange={(e) => setPersonal({ ...personal, email: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Mobile Number *</Label>
                <Input id="phone" type="tel" placeholder="+91 98765 43210" value={personal.phone} onChange={(e) => setPersonal({ ...personal, phone: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="City, State" value={personal.address} onChange={(e) => setPersonal({ ...personal, address: e.target.value })} />
              </div>
            </div>

            <Button
              className="w-full py-6 rounded-2xl font-bold text-base gradient-nature text-primary-foreground mt-4"
              onClick={() => {
                if (!personal.fullName || !personal.email || !personal.phone) {
                  toast({ title: "Missing fields", description: "Please fill all required fields.", variant: "destructive" });
                  return;
                }
                setStep(2);
              }}
            >
              Next – Organization Details
            </Button>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-5 h-5 text-primary" />
              <h2 className="font-bold text-foreground text-lg">Organization Details</h2>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="orgName">Organization Name *</Label>
                <Input id="orgName" placeholder="NGO or NMC name" value={org.organizationName} onChange={(e) => setOrg({ ...org, organizationName: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="orgType">Organization Type</Label>
                <Input id="orgType" placeholder="NGO / NMC / Trust" value={org.organizationType} onChange={(e) => setOrg({ ...org, organizationType: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="caretakerId">
                  <span className="flex items-center gap-1.5">
                    <IdCard className="w-4 h-4" />
                    Caretaker ID (given by organization) *
                  </span>
                </Label>
                <Input id="caretakerId" placeholder="e.g. CRT-2024-001" value={org.caretakerId} onChange={(e) => setOrg({ ...org, caretakerId: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="designation">Designation</Label>
                <Input id="designation" placeholder="Field Officer / Coordinator" value={org.designation} onChange={(e) => setOrg({ ...org, designation: e.target.value })} />
              </div>
            </div>

            <Button className="w-full py-6 rounded-2xl font-bold text-base gradient-nature text-primary-foreground mt-4" onClick={handleSignup}>
              Create Account
            </Button>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default CaretakerSignupPage;

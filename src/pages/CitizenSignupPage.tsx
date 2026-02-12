import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Users, Phone, Mail, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/contexts/UserContext";

const CitizenSignupPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
  });

  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const handleSendOtp = () => {
    if (!form.fullName || !form.email || !form.phone) {
      toast({ title: "Missing fields", description: "Please fill all required fields.", variant: "destructive" });
      return;
    }
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, "").slice(-10))) {
      toast({ title: "Invalid phone", description: "Enter a valid 10-digit mobile number.", variant: "destructive" });
      return;
    }
    setOtpSent(true);
    toast({ title: "OTP Sent", description: `Verification code sent to ${form.phone}` });
  };

  const { login } = useUser();

  const handleVerifyAndSignup = () => {
    if (otp.length < 4) {
      toast({ title: "Invalid OTP", description: "Please enter the verification code.", variant: "destructive" });
      return;
    }
    login({ name: form.fullName, role: "citizen", ...form });
    toast({ title: "Welcome!", description: "Account created successfully." });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="gradient-hero px-6 pt-12 pb-8 rounded-b-[2rem]">
        <button onClick={() => (otpSent ? setOtpSent(false) : navigate("/"))} className="flex items-center gap-1 text-primary-foreground/80 mb-4">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back</span>
        </button>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl gradient-gold shadow-glow flex items-center justify-center">
            <Users className="w-6 h-6 text-accent-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary-foreground">Volunteer / Citizen Signup</h1>
            <p className="text-primary-foreground/70 text-xs">Authenticate with mobile & email</p>
          </div>
        </div>
      </div>

      <motion.div
        key={otpSent ? "otp" : "form"}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="flex-1 px-6 py-6 space-y-5"
      >
        {!otpSent ? (
          <>
            <div className="flex items-center gap-2 mb-2">
              <User className="w-5 h-5 text-primary" />
              <h2 className="font-bold text-foreground text-lg">Personal Information</h2>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input id="fullName" placeholder="Enter your full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">
                  <span className="flex items-center gap-1.5"><Mail className="w-4 h-4" /> Email Address *</span>
                </Label>
                <Input id="email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">
                  <span className="flex items-center gap-1.5"><Phone className="w-4 h-4" /> Mobile Number *</span>
                </Label>
                <Input id="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="city">City</Label>
                <Input id="city" placeholder="Your city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              </div>
            </div>

            <Button className="w-full py-6 rounded-2xl font-bold text-base gradient-nature text-primary-foreground mt-4" onClick={handleSendOtp}>
              Send OTP & Verify
            </Button>
          </>
        ) : (
          <>
            <div className="text-center space-y-3 py-4">
              <div className="w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center mx-auto">
                <Phone className="w-8 h-8 text-accent-foreground" />
              </div>
              <h2 className="font-bold text-foreground text-lg">Verify Mobile Number</h2>
              <p className="text-muted-foreground text-sm">
                Enter the OTP sent to <span className="font-semibold text-foreground">{form.phone}</span>
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="otp">Verification Code *</Label>
                <Input
                  id="otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  className="text-center text-2xl tracking-[0.5em] font-bold"
                />
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Didn't receive? <button className="text-primary font-semibold" onClick={handleSendOtp}>Resend OTP</button>
              </p>
            </div>

            <Button className="w-full py-6 rounded-2xl font-bold text-base gradient-nature text-primary-foreground mt-4" onClick={handleVerifyAndSignup}>
              Verify & Create Account
            </Button>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default CitizenSignupPage;

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, TreePine, MapPin, Camera } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { v4 as uuidv4 } from "uuid";
import AppShell from "@/components/AppShell";

const RegisterTreePage = () => {
  const navigate = useNavigate();
  const [species, setSpecies] = useState("");
  const [address, setAddress] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [newTreeId, setNewTreeId] = useState("");

  const handleSubmit = () => {
    if (!species || !address) return;
    const treeId = `tree-${uuidv4().slice(0, 8)}`;
    setNewTreeId(treeId);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <AppShell>
        <div className="min-h-screen flex flex-col items-center justify-center px-5">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <div className="w-20 h-20 rounded-3xl gradient-nature shadow-glow flex items-center justify-center mx-auto mb-4">
              <TreePine className="w-10 h-10 text-primary-foreground" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-1">Tree Registered! 🎉</h2>
            <p className="text-sm text-muted-foreground mb-4">ID: {newTreeId}</p>

            <div className="bg-card rounded-3xl p-6 shadow-elevated inline-block mb-4">
              <QRCodeSVG
                value={`scangrow://tree/${newTreeId}`}
                size={160}
                bgColor="transparent"
                fgColor="hsl(152, 55%, 33%)"
                level="H"
              />
            </div>
            <p className="text-xs text-muted-foreground mb-6">
              This QR code is now linked to the tree profile
            </p>

            <div className="flex gap-3 w-full max-w-xs mx-auto">
              <button
                onClick={() => navigate("/dashboard")}
                className="flex-1 py-3 rounded-2xl gradient-nature text-primary-foreground font-semibold text-sm"
              >
                Go Home
              </button>
              <button
                onClick={() => { setSubmitted(false); setSpecies(""); setAddress(""); }}
                className="flex-1 py-3 rounded-2xl bg-secondary text-secondary-foreground font-semibold text-sm"
              >
                Add Another
              </button>
            </div>
          </motion.div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="px-5 pt-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <h1 className="text-xl font-bold text-foreground mb-1">Register New Tree</h1>
        <p className="text-sm text-muted-foreground mb-6">
          A unique QR code will be generated automatically
        </p>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-foreground mb-1 block">Species</label>
            <input
              type="text"
              placeholder="e.g. Neem, Banyan, Peepal..."
              value={species}
              onChange={(e) => setSpecies(e.target.value)}
              className="w-full px-4 py-3 bg-card rounded-xl border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-foreground mb-1 block">Location / Address</label>
            <input
              type="text"
              placeholder="e.g. MG Road, Near City Park"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-4 py-3 bg-card rounded-xl border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <button className="w-full py-3 rounded-xl bg-card border border-dashed border-border text-muted-foreground text-sm flex items-center justify-center gap-2">
            <Camera className="w-4 h-4" /> Upload Tree Photo
          </button>

          <div className="bg-secondary/50 rounded-xl p-3 flex items-center gap-2 text-xs text-secondary-foreground">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            GPS location will be captured automatically
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleSubmit}
            disabled={!species || !address}
            className={`w-full py-4 rounded-2xl font-bold text-sm transition-all ${
              species && address
                ? "gradient-nature text-primary-foreground shadow-elevated"
                : "bg-muted text-muted-foreground"
            }`}
          >
            Register Tree & Generate QR
          </motion.button>
        </div>
      </div>
    </AppShell>
  );
};

export default RegisterTreePage;

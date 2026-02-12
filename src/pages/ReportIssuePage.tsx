import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, AlertTriangle, Camera, CheckCircle2 } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import AppShell from "@/components/AppShell";
import { MOCK_TREES, ReportType } from "@/lib/data";

const reportTypes: { type: ReportType; icon: string; color: string }[] = [
  { type: "Needs Water", icon: "💧", color: "bg-secondary" },
  { type: "Needs Fertilizer", icon: "🌱", color: "bg-accent/10" },
  { type: "Tree Damaged", icon: "🚨", color: "bg-destructive/10" },
];

const ReportIssuePage = () => {
  const { treeId } = useParams();
  const navigate = useNavigate();
  const tree = MOCK_TREES.find((t) => t.id === treeId);
  const [selected, setSelected] = useState<ReportType | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <AppShell>
        <div className="min-h-screen flex flex-col items-center justify-center px-5">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
            <CheckCircle2 className="w-16 h-16 text-risk-healthy mx-auto mb-4" />
            <h2 className="text-xl font-bold text-foreground mb-1">Report Submitted! 🌱</h2>
            <p className="text-sm text-muted-foreground mb-6">Thank you for helping our trees. +10 points earned!</p>
            <button onClick={() => navigate("/dashboard")} className="px-8 py-3 rounded-2xl gradient-nature text-primary-foreground font-semibold text-sm">
              Back to Home
            </button>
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

        <h1 className="text-xl font-bold text-foreground mb-1">Report an Issue</h1>
        <p className="text-sm text-muted-foreground mb-6">
          {tree ? tree.species : "Tree"} · {tree?.address}
        </p>

        <div className="space-y-3 mb-6">
          {reportTypes.map((rt) => (
            <button
              key={rt.type}
              onClick={() => setSelected(rt.type)}
              className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-3 ${
                selected === rt.type ? "border-primary bg-secondary shadow-card" : "border-border bg-card"
              }`}
            >
              <span className="text-2xl">{rt.icon}</span>
              <span className="font-semibold text-foreground">{rt.type}</span>
            </button>
          ))}
        </div>

        <button className="w-full py-3 rounded-xl bg-card border border-dashed border-border text-muted-foreground text-sm flex items-center justify-center gap-2 mb-6">
          <Camera className="w-4 h-4" /> Add Photo (optional)
        </button>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => setSubmitted(true)}
          disabled={!selected}
          className={`w-full py-4 rounded-2xl font-bold text-sm transition-all ${
            selected ? "gradient-danger text-destructive-foreground shadow-elevated" : "bg-muted text-muted-foreground"
          }`}
        >
          <AlertTriangle className="w-4 h-4 inline mr-2" />
          Submit Report
        </motion.button>
      </div>
    </AppShell>
  );
};

export default ReportIssuePage;

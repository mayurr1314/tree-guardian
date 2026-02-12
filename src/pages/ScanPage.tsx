import { useState } from "react";
import { motion } from "framer-motion";
import { ScanLine, Camera, Flashlight, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppShell from "@/components/AppShell";
import { MOCK_TREES } from "@/lib/data";

const ScanPage = () => {
  const navigate = useNavigate();
  const [showManual, setShowManual] = useState(false);
  const [manualId, setManualId] = useState("");

  const handleManualScan = () => {
    const tree = MOCK_TREES.find((t) => t.id === manualId.trim());
    if (tree) {
      navigate(`/tree/${tree.id}`);
    }
  };

  const simulateScan = () => {
    // Simulate scanning a random tree
    const randomTree = MOCK_TREES[Math.floor(Math.random() * MOCK_TREES.length)];
    navigate(`/tree/${randomTree.id}`);
  };

  return (
    <AppShell>
      <div className="min-h-screen flex flex-col items-center justify-center px-5 relative">
        {/* Scanner Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative w-64 h-64 mb-8"
        >
          {/* Scanner Frame */}
          <div className="absolute inset-0 rounded-3xl border-2 border-primary/30" />
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-3xl" />
          <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-primary rounded-tr-3xl" />
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-primary rounded-bl-3xl" />
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-3xl" />

          {/* Scan Line Animation */}
          <motion.div
            animate={{ y: [0, 240, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-2 left-4 right-4 h-0.5 gradient-nature rounded-full shadow-glow"
          />

          {/* Center Icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <ScanLine className="w-16 h-16 text-primary/20" />
          </div>
        </motion.div>

        <h2 className="text-lg font-bold text-foreground mb-1">Scan Tree QR Code</h2>
        <p className="text-sm text-muted-foreground text-center mb-6">
          Point your camera at a tree's QR code to view its profile
        </p>

        {/* Demo: Simulate Scan */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={simulateScan}
          className="w-full max-w-xs py-4 rounded-2xl gradient-nature text-primary-foreground font-bold text-sm shadow-elevated flex items-center justify-center gap-2 mb-3"
        >
          <Camera className="w-5 h-5" />
          Simulate QR Scan
        </motion.button>

        <button
          onClick={() => setShowManual(!showManual)}
          className="text-sm text-primary font-semibold"
        >
          Enter Tree ID manually
        </button>

        {showManual && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="w-full max-w-xs mt-3 space-y-2"
          >
            <input
              type="text"
              placeholder="e.g. tree-001"
              value={manualId}
              onChange={(e) => setManualId(e.target.value)}
              className="w-full px-4 py-3 bg-card rounded-xl border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              onClick={handleManualScan}
              className="w-full py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold text-sm"
            >
              Look Up Tree
            </button>
          </motion.div>
        )}
      </div>
    </AppShell>
  );
};

export default ScanPage;

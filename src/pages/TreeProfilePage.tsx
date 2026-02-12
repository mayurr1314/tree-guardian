import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { ArrowLeft, Droplets, Leaf, MapPin, Calendar, Download, AlertTriangle, CheckCircle2 } from "lucide-react";
import AppShell from "@/components/AppShell";
import RiskBadge from "@/components/RiskBadge";
import { MOCK_TREES, MOCK_LOGS, MOCK_REPORTS } from "@/lib/data";

const TreeProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const tree = MOCK_TREES.find((t) => t.id === id);
  const role = localStorage.getItem("scanGrowRole") || "citizen";

  if (!tree) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-screen">
          <p className="text-muted-foreground">Tree not found</p>
        </div>
      </AppShell>
    );
  }

  const logs = MOCK_LOGS.filter((l) => l.treeId === tree.id);
  const reports = MOCK_REPORTS.filter((r) => r.treeId === tree.id);

  const healthColor = {
    Healthy: "text-risk-healthy",
    "Needs Care": "text-risk-warning",
    Critical: "text-risk-critical",
  }[tree.healthStatus];

  return (
    <AppShell>
      <div className="px-5 pt-8">
        {/* Back button */}
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        {/* QR & Tree Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-3xl p-5 shadow-card text-center mb-4"
        >
          <div className="w-32 h-32 mx-auto bg-background rounded-2xl p-3 mb-3 shadow-card">
            <QRCodeSVG
              value={`scangrow://tree/${tree.id}`}
              size={104}
              bgColor="transparent"
              fgColor="hsl(152, 55%, 33%)"
              level="H"
            />
          </div>
          <h1 className="text-lg font-bold text-foreground">{tree.species}</h1>
          <p className="text-xs text-muted-foreground flex items-center justify-center gap-1 mt-1">
            <MapPin className="w-3 h-3" /> {tree.address}
          </p>
          <div className="flex items-center justify-center gap-3 mt-3">
            <RiskBadge level={tree.riskLevel} />
            <span className={`text-sm font-semibold ${healthColor}`}>
              {tree.healthStatus}
            </span>
          </div>

          <button className="mt-3 flex items-center gap-1 mx-auto text-xs text-primary font-semibold">
            <Download className="w-3 h-3" /> Download QR
          </button>
        </motion.div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-card rounded-2xl p-3 shadow-card">
            <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1">
              <Calendar className="w-3 h-3" /> Planted
            </div>
            <p className="font-semibold text-sm text-foreground">
              {new Date(tree.plantationDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
            </p>
          </div>
          <div className="bg-card rounded-2xl p-3 shadow-card">
            <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1">
              <Droplets className="w-3 h-3" /> Last Watered
            </div>
            <p className="font-semibold text-sm text-foreground">
              {tree.lastWatered ? new Date(tree.lastWatered).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "Never"}
            </p>
          </div>
          <div className="bg-card rounded-2xl p-3 shadow-card">
            <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1">
              <Leaf className="w-3 h-3" /> Last Fertilized
            </div>
            <p className="font-semibold text-sm text-foreground">
              {tree.lastFertilized ? new Date(tree.lastFertilized).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "Never"}
            </p>
          </div>
          <div className="bg-card rounded-2xl p-3 shadow-card">
            <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1">
              📍 GPS
            </div>
            <p className="font-semibold text-sm text-foreground">
              {tree.location.lat.toFixed(3)}, {tree.location.lng.toFixed(3)}
            </p>
          </div>
        </div>

        {/* Caretaker Actions */}
        {role === "caretaker" && (
          <div className="flex gap-3 mb-4">
            <button className="flex-1 py-3 rounded-2xl gradient-nature text-primary-foreground font-semibold text-sm shadow-card flex items-center justify-center gap-2">
              <Droplets className="w-4 h-4" /> Mark Watered
            </button>
            <button className="flex-1 py-3 rounded-2xl gradient-gold text-accent-foreground font-semibold text-sm shadow-card flex items-center justify-center gap-2">
              <Leaf className="w-4 h-4" /> Mark Fertilized
            </button>
          </div>
        )}

        {/* Citizen Report Button */}
        {role === "citizen" && (
          <button
            onClick={() => navigate(`/report/${tree.id}`)}
            className="w-full py-3 rounded-2xl gradient-danger text-destructive-foreground font-semibold text-sm shadow-card flex items-center justify-center gap-2 mb-4"
          >
            <AlertTriangle className="w-4 h-4" /> Report Issue
          </button>
        )}

        {/* Maintenance History */}
        <section className="mb-4">
          <h2 className="font-bold text-foreground mb-3">Maintenance History</h2>
          {logs.length > 0 ? (
            <div className="space-y-2">
              {logs.map((log) => (
                <div key={log.id} className="bg-card rounded-xl p-3 shadow-card flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    log.type === "Water" ? "bg-secondary" : "bg-accent/10"
                  }`}>
                    {log.type === "Water" ? <Droplets className="w-4 h-4 text-primary" /> : <Leaf className="w-4 h-4 text-accent" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground">{log.type}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {new Date(log.timestamp).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-risk-healthy" />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">No maintenance logs yet</p>
          )}
        </section>

        {/* Reports */}
        {reports.length > 0 && (
          <section className="mb-6">
            <h2 className="font-bold text-foreground mb-3">Citizen Reports</h2>
            <div className="space-y-2">
              {reports.map((r) => (
                <div key={r.id} className="bg-card rounded-xl p-3 shadow-card flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
                    <AlertTriangle className="w-4 h-4 text-destructive" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground">{r.reportType}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {new Date(r.timestamp).toLocaleDateString("en-IN")} · {r.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
};

export default TreeProfilePage;

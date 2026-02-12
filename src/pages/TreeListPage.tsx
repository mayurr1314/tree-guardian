import { useState } from "react";
import { Search, Filter } from "lucide-react";
import AppShell from "@/components/AppShell";
import TreeCard from "@/components/TreeCard";
import { MOCK_TREES } from "@/lib/data";
import type { RiskLevel } from "@/lib/data";

const filters: { label: string; value: RiskLevel | "All" }[] = [
  { label: "All", value: "All" },
  { label: "🟢 Low", value: "Low" },
  { label: "🟡 Medium", value: "Medium" },
  { label: "🔴 High", value: "High" },
];

const TreeListPage = () => {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<RiskLevel | "All">("All");

  const filtered = MOCK_TREES.filter((t) => {
    const matchSearch = t.species.toLowerCase().includes(search.toLowerCase()) || t.address.toLowerCase().includes(search.toLowerCase());
    const matchFilter = activeFilter === "All" || t.riskLevel === activeFilter;
    return matchSearch && matchFilter;
  });

  return (
    <AppShell>
      <div className="px-5 pt-12">
        <h1 className="text-xl font-bold text-foreground mb-4">All Trees</h1>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search species or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-card rounded-xl border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-5 overflow-x-auto">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeFilter === f.value
                  ? "gradient-nature text-primary-foreground shadow-card"
                  : "bg-card text-foreground border border-border"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Tree List */}
        <div className="space-y-3">
          {filtered.length > 0 ? (
            filtered.map((tree) => <TreeCard key={tree.id} tree={tree} />)
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-sm">No trees found</p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
};

export default TreeListPage;

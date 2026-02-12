import { v4 as uuidv4 } from "uuid";

export type UserRole = "caretaker" | "citizen" | "admin";

export type HealthStatus = "Healthy" | "Needs Care" | "Critical";
export type RiskLevel = "Low" | "Medium" | "High";
export type ReportType = "Needs Water" | "Needs Fertilizer" | "Tree Damaged";
export type ReportStatus = "Pending" | "Resolved";
export type MaintenanceType = "Water" | "Fertilizer";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  points: number;
  activityStreak: number;
  assignedTrees: string[];
  badges: string[];
  avatar?: string;
}

export interface Tree {
  id: string;
  qrCodeUrl: string;
  species: string;
  plantationDate: string;
  location: { lat: number; lng: number };
  address: string;
  lastWatered: string | null;
  lastFertilized: string | null;
  healthStatus: HealthStatus;
  riskLevel: RiskLevel;
  photoUrl?: string;
  assignedTo: string;
}

export interface MaintenanceLog {
  id: string;
  treeId: string;
  type: MaintenanceType;
  photoUrl?: string;
  timestamp: string;
  updatedBy: string;
  location: { lat: number; lng: number };
}

export interface IssueReport {
  id: string;
  treeId: string;
  reportType: ReportType;
  photoUrl?: string;
  reportedBy: string;
  status: ReportStatus;
  timestamp: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const BADGES: Badge[] = [
  { id: "tree-guardian", name: "Tree Guardian", icon: "🛡️", description: "Maintain 10+ trees" },
  { id: "eco-hero", name: "Eco Hero", icon: "🌍", description: "100+ maintenance activities" },
  { id: "water-warrior", name: "Water Warrior", icon: "💧", description: "50+ watering sessions" },
  { id: "green-streak", name: "Green Streak", icon: "🔥", description: "7-day activity streak" },
  { id: "first-report", name: "First Reporter", icon: "📢", description: "Submit first issue report" },
];

export const MOCK_TREES: Tree[] = [
  {
    id: "tree-001",
    qrCodeUrl: "",
    species: "Neem (Azadirachta indica)",
    plantationDate: "2024-03-15",
    location: { lat: 19.076, lng: 72.8777 },
    address: "MG Road, Near City Park",
    lastWatered: "2026-02-09",
    lastFertilized: "2026-01-28",
    healthStatus: "Healthy",
    riskLevel: "Low",
    assignedTo: "user-001",
  },
  {
    id: "tree-002",
    qrCodeUrl: "",
    species: "Banyan (Ficus benghalensis)",
    plantationDate: "2024-06-20",
    location: { lat: 19.082, lng: 72.881 },
    address: "Gandhi Nagar, Block B",
    lastWatered: "2026-02-04",
    lastFertilized: "2026-01-15",
    healthStatus: "Needs Care",
    riskLevel: "Medium",
    assignedTo: "user-001",
  },
  {
    id: "tree-003",
    qrCodeUrl: "",
    species: "Gulmohar (Delonix regia)",
    plantationDate: "2023-11-10",
    location: { lat: 19.07, lng: 72.87 },
    address: "Shivaji Park, Zone 3",
    lastWatered: "2026-01-20",
    lastFertilized: "2025-12-10",
    healthStatus: "Critical",
    riskLevel: "High",
    assignedTo: "user-001",
  },
  {
    id: "tree-004",
    qrCodeUrl: "",
    species: "Peepal (Ficus religiosa)",
    plantationDate: "2024-01-05",
    location: { lat: 19.09, lng: 72.89 },
    address: "Riverside Walk, Section 2",
    lastWatered: "2026-02-10",
    lastFertilized: "2026-02-01",
    healthStatus: "Healthy",
    riskLevel: "Low",
    assignedTo: "user-001",
  },
];

export const MOCK_USER: User = {
  id: "user-001",
  name: "Priya Sharma",
  role: "caretaker",
  points: 1250,
  activityStreak: 12,
  assignedTrees: ["tree-001", "tree-002", "tree-003", "tree-004"],
  badges: ["tree-guardian", "water-warrior", "green-streak"],
};

export const MOCK_LEADERBOARD: User[] = [
  { ...MOCK_USER },
  { id: "user-002", name: "Amit Patel", role: "caretaker", points: 980, activityStreak: 8, assignedTrees: [], badges: ["eco-hero"] },
  { id: "user-003", name: "Ravi Kumar", role: "citizen", points: 720, activityStreak: 5, assignedTrees: [], badges: ["first-report"] },
  { id: "user-004", name: "Sneha Desai", role: "caretaker", points: 650, activityStreak: 3, assignedTrees: [], badges: [] },
  { id: "user-005", name: "Kiran Joshi", role: "citizen", points: 430, activityStreak: 2, assignedTrees: [], badges: [] },
];

export const MOCK_LOGS: MaintenanceLog[] = [
  { id: "log-1", treeId: "tree-001", type: "Water", timestamp: "2026-02-09T10:30:00Z", updatedBy: "user-001", location: { lat: 19.076, lng: 72.8777 } },
  { id: "log-2", treeId: "tree-001", type: "Fertilizer", timestamp: "2026-01-28T09:00:00Z", updatedBy: "user-001", location: { lat: 19.076, lng: 72.8777 } },
  { id: "log-3", treeId: "tree-002", type: "Water", timestamp: "2026-02-04T14:00:00Z", updatedBy: "user-001", location: { lat: 19.082, lng: 72.881 } },
];

export const MOCK_REPORTS: IssueReport[] = [
  { id: "rpt-1", treeId: "tree-003", reportType: "Needs Water", reportedBy: "user-003", status: "Pending", timestamp: "2026-02-08T16:00:00Z" },
  { id: "rpt-2", treeId: "tree-002", reportType: "Tree Damaged", reportedBy: "user-005", status: "Pending", timestamp: "2026-02-07T11:00:00Z" },
];

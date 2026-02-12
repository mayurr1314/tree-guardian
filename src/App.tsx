import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider } from "@/contexts/UserContext";
import LoginPage from "./pages/LoginPage";
import CaretakerSignupPage from "./pages/CaretakerSignupPage";
import CaretakerLoginPage from "./pages/CaretakerLoginPage";
import CitizenSignupPage from "./pages/CitizenSignupPage";
import CitizenLoginPage from "./pages/CitizenLoginPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import Dashboard from "./pages/Dashboard";
import TreeListPage from "./pages/TreeListPage";
import TreeProfilePage from "./pages/TreeProfilePage";
import ScanPage from "./pages/ScanPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import RegisterTreePage from "./pages/RegisterTreePage";
import ReportIssuePage from "./pages/ReportIssuePage";
import ProfilePage from "./pages/ProfilePage";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <UserProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/signup/caretaker" element={<CaretakerSignupPage />} />
            <Route path="/login/caretaker" element={<CaretakerLoginPage />} />
            <Route path="/signup/citizen" element={<CitizenSignupPage />} />
            <Route path="/login/citizen" element={<CitizenLoginPage />} />
            <Route path="/login/admin" element={<AdminLoginPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/trees" element={<TreeListPage />} />
            <Route path="/tree/:id" element={<TreeProfilePage />} />
            <Route path="/scan" element={<ScanPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/register-tree" element={<RegisterTreePage />} />
            <Route path="/report/:treeId" element={<ReportIssuePage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </UserProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

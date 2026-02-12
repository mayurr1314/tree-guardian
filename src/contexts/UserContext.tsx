import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { User, MOCK_USER, MOCK_LEADERBOARD } from "@/lib/data";

interface UserContextType {
  currentUser: User | null;
  login: (userData: Partial<User> & { name: string; role: string }) => void;
  logout: () => void;
  isLoggedIn: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Simulated user database (combines mock data with registered users from localStorage)
const getRegisteredUsers = (): Record<string, any> => {
  try {
    const stored = localStorage.getItem("scanGrowRegisteredUsers");
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

const saveRegisteredUser = (key: string, userData: any) => {
  const users = getRegisteredUsers();
  users[key] = userData;
  localStorage.setItem("scanGrowRegisteredUsers", JSON.stringify(users));
};

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Restore session on mount
    const savedUser = localStorage.getItem("scanGrowCurrentUser");
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("scanGrowCurrentUser");
      }
    }
  }, []);

  const login = (userData: Partial<User> & { name: string; role: string }) => {
    const user: User = {
      id: userData.id || `user-${Date.now()}`,
      name: userData.name,
      role: userData.role as User["role"],
      points: userData.points || 0,
      activityStreak: userData.activityStreak || 0,
      assignedTrees: userData.assignedTrees || [],
      badges: userData.badges || [],
    };

    setCurrentUser(user);
    localStorage.setItem("scanGrowCurrentUser", JSON.stringify(user));
    localStorage.setItem("scanGrowRole", userData.role);

    // Save to registered users DB
    const key = `${userData.role}-${user.name.toLowerCase().replace(/\s/g, "-")}`;
    saveRegisteredUser(key, user);
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("scanGrowCurrentUser");
    localStorage.removeItem("scanGrowRole");
  };

  return (
    <UserContext.Provider value={{ currentUser, login, logout, isLoggedIn: !!currentUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within UserProvider");
  return context;
};

// Helper: find user for login
export const findUserForLogin = (identifier: string, role: string): User | null => {
  // Check mock data first
  const allMockUsers = [MOCK_USER, ...MOCK_LEADERBOARD];
  const mockMatch = allMockUsers.find(
    (u) => u.name.toLowerCase() === identifier.toLowerCase() && u.role === role
  );
  if (mockMatch) return mockMatch;

  // Check registered users
  const registered = getRegisteredUsers();
  const match = Object.values(registered).find(
    (u: any) => (u.name?.toLowerCase() === identifier.toLowerCase() || u.caretakerId === identifier || u.phone === identifier || u.email?.toLowerCase() === identifier.toLowerCase()) && u.role === role
  );
  return match as User | null;
};

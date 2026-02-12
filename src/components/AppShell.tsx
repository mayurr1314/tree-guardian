import { ReactNode } from "react";
import BottomNav from "./BottomNav";

const AppShell = ({ children, hideNav }: { children: ReactNode; hideNav?: boolean }) => {
  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto relative">
      <main className={hideNav ? "" : "pb-20"}>
        {children}
      </main>
      {!hideNav && <BottomNav />}
    </div>
  );
};

export default AppShell;

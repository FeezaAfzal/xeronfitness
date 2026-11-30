import React from "react";
import { 
  LayoutDashboard, 
  Target, 
  Dumbbell, 
  Bot, 
  Utensils, 
  LineChart, 
  Trophy, 
  Clock, 
  Watch, 
  User, 
  Mail,
  Zap
} from "lucide-react";

export type NavTab = 
  | "dashboard" 
  | "daily_quest" 
  | "exercises" 
  | "xeron_ai" 
  | "nutrition" 
  | "progress" 
  | "achievements" 
  | "my_routine" 
  | "wearables" 
  | "profile" 
  | "contact_us";

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems: { id: NavTab; label: string; icon: React.FC<{ className?: string }>; badge?: string }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "daily_quest", label: "Daily Quest", icon: Target, badge: "HOT" },
    { id: "exercises", label: "Exercises", icon: Dumbbell },
    { id: "my_routine", label: "My Routine", icon: Clock, badge: "TIMETABLE" },
    { id: "xeron_ai", label: "Xeron AI Coach", icon: Bot },
    { id: "nutrition", label: "Nutrition", icon: Utensils },
    { id: "progress", label: "Progress Analytics", icon: LineChart },
    { id: "achievements", label: "Achievements", icon: Trophy },
    { id: "wearables", label: "Connected Devices", icon: Watch },
    { id: "profile", label: "Player Profile", icon: User },
    { id: "contact_us", label: "Contact Us", icon: Mail },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-neutral-950 border-r border-red-950/60 p-4 min-h-[calc(100vh-61px)]">
      <div className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500 px-3 mb-3 flex items-center space-x-1.5">
        <Zap className="w-3.5 h-3.5 text-red-600" />
        <span>NAVIGATION MATRIX</span>
      </div>

      <nav className="space-y-1.5 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-mono font-semibold transition-all group ${
                isActive
                  ? "bg-red-950/70 border border-red-600/70 text-white shadow-md shadow-red-900/30"
                  : "text-neutral-400 hover:text-white hover:bg-neutral-900/80 border border-transparent hover:border-neutral-800"
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon
                  className={`w-4 h-4 transition-colors ${
                    isActive ? "text-red-500" : "text-neutral-500 group-hover:text-red-400"
                  }`}
                />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[10px] font-mono font-bold bg-red-900/50 text-red-300 border border-red-700/50 px-1.5 py-0.5 rounded">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Branding Slogan */}
      <div className="mt-auto pt-4 border-t border-neutral-900 text-center">
        <p className="text-[11px] font-mono font-black tracking-widest text-neutral-500 uppercase">
          POWER • PASSION • PERFORMANCE
        </p>
        <p className="text-[10px] font-mono text-red-600/70 mt-0.5">
          XERON PLATFORM v2.5
        </p>
      </div>
    </aside>
  );
};

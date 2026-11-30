import React, { useState } from "react";
import { NavTab } from "./Sidebar";
import { 
  LayoutDashboard, 
  Target, 
  Dumbbell, 
  Clock, 
  MoreHorizontal, 
  Bot, 
  Utensils, 
  LineChart, 
  Trophy, 
  Watch, 
  User, 
  Mail,
  X 
} from "lucide-react";

interface MobileNavProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ activeTab, setActiveTab }) => {
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  const primaryTabs: { id: NavTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: "dashboard", label: "Home", icon: LayoutDashboard },
    { id: "daily_quest", label: "Quests", icon: Target },
    { id: "exercises", label: "Workouts", icon: Dumbbell },
    { id: "my_routine", label: "Routine", icon: Clock },
  ];

  const secondaryTabs: { id: NavTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: "xeron_ai", label: "Xeron AI Coach", icon: Bot },
    { id: "nutrition", label: "Nutrition", icon: Utensils },
    { id: "progress", label: "Progress Analytics", icon: LineChart },
    { id: "achievements", label: "Achievements", icon: Trophy },
    { id: "wearables", label: "Connected Devices", icon: Watch },
    { id: "profile", label: "Player Profile", icon: User },
    { id: "contact_us", label: "Contact Us", icon: Mail },
  ];

  const handleSelect = (tab: NavTab) => {
    setActiveTab(tab);
    setIsMoreOpen(false);
  };

  return (
    <>
      {/* Bottom Sticky Mobile Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-neutral-950/95 backdrop-blur-md border-t border-red-950/80 px-2 py-2 flex items-center justify-around shadow-2xl shadow-black">
        {primaryTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => handleSelect(tab.id)}
              className={`flex flex-col items-center py-1 px-3 rounded-lg text-xs font-mono transition-all ${
                isActive ? "text-red-500 font-bold bg-red-950/40" : "text-neutral-400 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}

        {/* More Menu Trigger */}
        <button
          onClick={() => setIsMoreOpen(true)}
          className={`flex flex-col items-center py-1 px-3 rounded-lg text-xs font-mono transition-all ${
            secondaryTabs.some((t) => t.id === activeTab) ? "text-red-500 font-bold bg-red-950/40" : "text-neutral-400 hover:text-white"
          }`}
        >
          <MoreHorizontal className="w-5 h-5 mb-0.5" />
          <span>More</span>
        </button>
      </div>

      {/* More Options Modal / Drawer */}
      {isMoreOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
          <div className="w-4/5 max-w-sm bg-neutral-950 border-l border-red-900/60 h-full p-5 flex flex-col space-y-4 overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
              <span className="text-sm font-mono font-bold uppercase tracking-widest text-red-500">
                XERON NAVIGATION
              </span>
              <button
                onClick={() => setIsMoreOpen(false)}
                className="p-1 text-neutral-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-2 flex-1">
              {secondaryTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => handleSelect(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-mono font-semibold transition-all ${
                      isActive
                        ? "bg-red-950/80 border border-red-600 text-white"
                        : "bg-neutral-900/80 border border-neutral-800 text-neutral-300 hover:text-white"
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? "text-red-500" : "text-neutral-400"}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-neutral-900 text-center">
              <p className="text-xs font-mono font-black text-red-600">
                COMPETE WITHOUT LIMITS
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

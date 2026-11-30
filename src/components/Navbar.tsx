import React from "react";
import { BRAND_NAME, BRAND_LOGO_URL, getRankFromLevel, getTitleFromLevel } from "../lib/constants";
import { useAuth } from "../context/AuthContext";
import { Bell, User, LogOut, Flame, Shield, Award, UserCheck } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  onOpenNotifications: () => void;
  onOpenProfile: () => void;
  onOpenRankModal?: () => void;
  onOpenLevelModal?: () => void;
  onOpenTitleModal?: () => void;
  unreadNotificationsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenNotifications,
  onOpenProfile,
  onOpenRankModal,
  onOpenLevelModal,
  onOpenTitleModal,
  unreadNotificationsCount,
}) => {
  const { user, stats, signout } = useAuth();
  const activeTitle = stats ? getTitleFromLevel(stats.level) : null;

  return (
    <header className="sticky top-0 z-40 bg-neutral-950/90 backdrop-blur-md border-b border-red-950/60 px-4 lg:px-8 py-3 flex items-center justify-between shadow-lg shadow-black/80">
      {/* Brand Logo & Name */}
      <div className="flex items-center space-x-3">
        <img
          src={BRAND_LOGO_URL}
          alt="XERON Logo"
          className="h-9 w-auto rounded object-contain border border-red-600/40 shadow-sm shadow-red-600/20"
        />
        <div className="hidden sm:block">
          <span className="text-xl font-black tracking-widest text-white uppercase font-mono">
            {BRAND_NAME}
          </span>
          <span className="block text-[10px] font-mono text-red-500 font-semibold tracking-wider uppercase">
            COMPETE WITHOUT LIMITS
          </span>
        </div>
      </div>

      {/* User Stats Summary & Quick Actions */}
      {user && stats && activeTitle && (
        <div className="flex items-center space-x-2.5 sm:space-x-4">
          {/* Guest Mode Badge */}
          {user.isGuest && (
            <div
              className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/40 text-amber-600 dark:text-amber-400 font-mono text-xs font-bold uppercase tracking-wider"
              title="You are currently in Guest Mode (Demo Session)"
            >
              <UserCheck className="w-3.5 h-3.5 shrink-0 text-amber-500" />
              <span className="hidden sm:inline">GUEST MODE</span>
              <span className="sm:hidden">GUEST</span>
            </div>
          )}

          {/* Title Pill Badge */}
          <button
            onClick={onOpenTitleModal}
            className={`hidden xl:flex items-center space-x-1.5 bg-neutral-900 hover:bg-neutral-800 border px-2.5 sm:px-3 py-1 rounded-lg transition-all cursor-pointer group ${
              activeTitle.isSupreme
                ? "border-amber-500/80 hover:border-amber-400 text-amber-400 shadow-sm shadow-amber-500/20"
                : "border-neutral-800 hover:border-red-500/80 text-neutral-200 hover:text-red-300"
            }`}
            title="View Title Directory & Milestones"
          >
            <span className="text-xs">{activeTitle.badge}</span>
            <span className="text-xs font-mono font-bold uppercase tracking-tight">
              TITLE: <span className={activeTitle.isSupreme ? "text-amber-400" : "text-red-400 group-hover:text-red-300"}>{activeTitle.title}</span>
            </span>
          </button>

          {/* Rank Badge */}
          <button
            onClick={onOpenRankModal}
            className="hidden md:flex items-center space-x-1.5 bg-neutral-900 hover:bg-neutral-800 border border-red-900/60 hover:border-red-500/80 px-3 py-1 rounded-lg transition-all cursor-pointer hover:shadow-md hover:shadow-red-950/50 group"
            title="View Rank Ascension System"
          >
            <Shield className="w-4 h-4 text-red-500 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-mono font-bold text-red-400 group-hover:text-red-300">
              {getRankFromLevel(stats.level) === "XERON TITAN"
                ? "XERON TITAN"
                : getRankFromLevel(stats.level) === "S-RANK"
                ? "S-RANK"
                : `RANK ${getRankFromLevel(stats.level)}`}
            </span>
          </button>

          {/* Level Badge */}
          <button
            onClick={onOpenLevelModal}
            className="flex items-center space-x-1.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-amber-500/80 px-2.5 sm:px-3 py-1 rounded-lg transition-all cursor-pointer hover:shadow-md hover:shadow-amber-950/50 group"
            title="View Level & XP Progression"
          >
            <Award className="w-4 h-4 text-amber-500 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-mono font-bold text-white group-hover:text-amber-300">
              LVL {stats.level}
            </span>
          </button>

          {/* Streak Badge */}
          <div
            className={`flex items-center space-x-1.5 px-2.5 sm:px-3 py-1 rounded-lg transition-all ${
              stats.streakDays > 0
                ? "bg-red-950/70 border border-red-600/80 text-red-300 shadow-md shadow-red-600/30"
                : "bg-neutral-900 border border-neutral-800 text-neutral-500"
            }`}
            title={`Active Streak: ${stats.streakDays} Days`}
          >
            <Flame
              className={`w-4 h-4 ${
                stats.streakDays > 0
                  ? "text-red-500 animate-pulse filter drop-shadow-[0_0_6px_rgba(239,68,68,0.8)]"
                  : "text-neutral-600"
              }`}
            />
            <span className="text-xs font-mono font-bold">
              {stats.streakDays}d
            </span>
          </div>

          {/* Notifications Center Trigger */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-red-600/60 text-neutral-300 hover:text-white transition-all"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-mono">
                {unreadNotificationsCount > 9 ? "9+" : unreadNotificationsCount}
              </span>
            )}
          </button>

          {/* Theme Mode Toggle */}
          <ThemeToggle />

          {/* Profile Trigger */}
          <button
            onClick={onOpenProfile}
            className="flex items-center space-x-2 p-1.5 sm:px-3 sm:py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-red-600/60 text-neutral-200 transition-all"
            title="Player Profile"
          >
            <User className="w-4 h-4 text-red-500" />
            <span className="hidden sm:inline text-xs font-mono font-semibold truncate max-w-[120px]">
              {user.playerName}
            </span>
          </button>

          {/* Sign Out */}
          <button
            onClick={signout}
            className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-red-800 text-neutral-400 hover:text-red-400 transition-all"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};

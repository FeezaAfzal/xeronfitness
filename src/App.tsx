import React, { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { Navbar } from "./components/Navbar";
import { Sidebar, NavTab } from "./components/Sidebar";
import { MobileNav } from "./components/MobileNav";
import { LandingPage } from "./components/LandingPage";
import { AuthModal } from "./components/AuthModal";
import { OnboardingModal } from "./components/OnboardingModal";
import { DashboardView } from "./components/DashboardView";
import { DailyQuestView } from "./components/DailyQuestView";
import { ExerciseLibraryView } from "./components/ExerciseLibraryView";
import { MyRoutineView } from "./components/MyRoutineView";
import { XeronAiCoachView } from "./components/XeronAiCoachView";
import { NutritionView } from "./components/NutritionView";
import { ProgressAnalyticsView } from "./components/ProgressAnalyticsView";
import { AchievementsView } from "./components/AchievementsView";
import { WearablesView } from "./components/WearablesView";
import { PlayerProfileView } from "./components/PlayerProfileView";
import { ContactUsView } from "./components/ContactUsView";
import { SocialShareModal } from "./components/SocialShareModal";
import { CelebrationModal } from "./components/CelebrationModal";
import { NotificationCenterModal } from "./components/NotificationCenterModal";
import { PlayerRankModal } from "./components/PlayerRankModal";
import { PlayerLevelModal } from "./components/PlayerLevelModal";
import { TitleDirectoryModal } from "./components/TitleDirectoryModal";
import { GuestAscensionLockModal } from "./components/GuestAscensionLockModal";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { getNotifications } from "./lib/storage";
import { getRankFromLevel } from "./lib/constants";
import { ShieldAlert } from "lucide-react";

const AppContent: React.FC = () => {
  const { user, stats, isLoading, continueAsGuest, refreshUserData } = useAuth();

  const isGuestAscensionLocked = Boolean(
    user?.isGuest &&
    stats &&
    (stats.level >= 6 || stats.rank !== 'E' || getRankFromLevel(stats.level) !== 'E')
  );

  const [activeTab, setActiveTab] = useState<NavTab>("dashboard");

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<"signin" | "signup">("signup");

  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isNotifCenterOpen, setIsNotifCenterOpen] = useState(false);
  const [isRankModalOpen, setIsRankModalOpen] = useState(false);
  const [isLevelModalOpen, setIsLevelModalOpen] = useState(false);
  const [isTitleModalOpen, setIsTitleModalOpen] = useState(false);

  const [celebration, setCelebration] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    type?: "level" | "rank" | "quest" | "general";
    xpEarned?: number;
  }>({
    isOpen: false,
    title: "",
    message: "",
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center font-mono">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-red-500 uppercase tracking-widest">
            INITIALIZING XERON CORE...
          </p>
        </div>
      </div>
    );
  }

  // Guest view: Landing Page
  if (!user) {
    return (
      <>
        <LandingPage
          onStartJourney={() => {
            setAuthModalMode("signup");
            setIsAuthModalOpen(true);
          }}
          onSignIn={() => {
            setAuthModalMode("signin");
            setIsAuthModalOpen(true);
          }}
          onContinueAsGuest={async () => {
            const res = await continueAsGuest();
            if (!res.success) {
              setAuthModalMode("signin");
              setIsAuthModalOpen(true);
            }
          }}
        />

        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          initialMode={authModalMode}
          onSuccessfulAuth={() => {
            setIsAuthModalOpen(false);
            setIsOnboardingOpen(true);
          }}
        />

        <OnboardingModal
          isOpen={isOnboardingOpen}
          onComplete={() => setIsOnboardingOpen(false)}
        />
      </>
    );
  }

  // Authenticated user view
  const unreadNotifs = getNotifications(user.id).filter((n) => !n.read).length;

  const triggerCelebration = (title: string, xp: number, message?: string, type?: "level" | "rank" | "quest" | "general") => {
    setCelebration({
      isOpen: true,
      title,
      message: message || `You earned +${xp} XP towards level advancement!`,
      type: type || "general",
      xpEarned: xp,
    });
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-red-600 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        onOpenNotifications={() => setIsNotifCenterOpen(true)}
        onOpenProfile={() => setActiveTab("profile")}
        onOpenRankModal={() => setIsRankModalOpen(true)}
        onOpenLevelModal={() => setIsLevelModalOpen(true)}
        onOpenTitleModal={() => setIsTitleModalOpen(true)}
        unreadNotificationsCount={unreadNotifs}
      />

      {/* Non-intrusive Guest Banner */}
      {user.isGuest && (
        <div className="bg-gradient-to-r from-amber-950/90 via-amber-900/80 to-amber-950/90 border-b border-amber-600/50 px-4 py-2 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-amber-200 gap-2 shrink-0 shadow-md">
          <div className="flex items-center space-x-2">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
            <span>You are in Guest Mode. Sign up to save your progress permanently!</span>
          </div>
          <button
            onClick={() => {
              setAuthModalMode("signup");
              setIsAuthModalOpen(true);
            }}
            className="px-3.5 py-1 rounded bg-amber-500 hover:bg-amber-400 text-black font-black uppercase tracking-wider text-[11px] transition-colors shrink-0 cursor-pointer shadow-sm"
          >
            CREATE ACCOUNT / SIGN UP
          </button>
        </div>
      )}

      {/* Main App Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Tab Content Canvas */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {activeTab === "dashboard" && (
            <DashboardView
              setActiveTab={setActiveTab}
              onOpenShareModal={() => setIsShareModalOpen(true)}
              onOpenRankModal={() => setIsRankModalOpen(true)}
              onOpenLevelModal={() => setIsLevelModalOpen(true)}
              onOpenTitleModal={() => setIsTitleModalOpen(true)}
              onTriggerCelebration={(title, xp) => triggerCelebration(title, xp, undefined, "general")}
            />
          )}

          {activeTab === "daily_quest" && (
            <DailyQuestView
              onTriggerCelebration={(title, xp) => triggerCelebration(title, xp, undefined, "quest")}
            />
          )}

          {activeTab === "exercises" && (
            <ExerciseLibraryView
              onSessionFinished={(session, levelUp, rankUp) => {
                refreshUserData();
                if (rankUp) {
                  triggerCelebration("RANK UP! PRESTIGE ASCENSION", session.xpEarned, `Rank Ascension Achieved!`, "rank");
                } else if (levelUp) {
                  triggerCelebration("LEVEL UP!", session.xpEarned, `Level Up Achieved!`, "level");
                } else {
                  triggerCelebration("WORKOUT COMPLETED!", session.xpEarned);
                }
              }}
            />
          )}

          {activeTab === "my_routine" && (
            <MyRoutineView
              onTriggerCelebration={(title, xp) => triggerCelebration(title, xp)}
            />
          )}

          {activeTab === "xeron_ai" && <XeronAiCoachView />}

          {activeTab === "nutrition" && <NutritionView />}

          {activeTab === "progress" && <ProgressAnalyticsView />}

          {activeTab === "achievements" && <AchievementsView />}

          {activeTab === "wearables" && <WearablesView />}

          {activeTab === "profile" && (
            <PlayerProfileView
              onOpenOnboarding={() => setIsOnboardingOpen(true)}
              onOpenShareModal={() => setIsShareModalOpen(true)}
            />
          )}

          {activeTab === "contact_us" && <ContactUsView />}
        </main>
      </div>

      {/* Mobile Sticky Bottom Nav */}
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Modals & Drawers */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onComplete={() => setIsOnboardingOpen(false)}
      />

      <SocialShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />

      <NotificationCenterModal
        isOpen={isNotifCenterOpen}
        onClose={() => setIsNotifCenterOpen(false)}
      />

      <CelebrationModal
        isOpen={celebration.isOpen}
        onClose={() => setCelebration((prev) => ({ ...prev, isOpen: false }))}
        title={celebration.title}
        message={celebration.message}
        type={celebration.type}
        xpEarned={celebration.xpEarned}
      />

      <PlayerRankModal
        isOpen={isRankModalOpen}
        onClose={() => setIsRankModalOpen(false)}
        currentRank={getRankFromLevel(stats?.level || 1)}
        currentLevel={stats?.level || 1}
      />

      <PlayerLevelModal
        isOpen={isLevelModalOpen}
        onClose={() => setIsLevelModalOpen(false)}
        currentLevel={stats?.level || 1}
        currentXp={stats?.xp || 0}
        xpForNextLevel={stats?.xpForNextLevel || 100}
        totalXpEarned={stats?.totalXpEarned || 0}
      />

      <TitleDirectoryModal
        isOpen={isTitleModalOpen}
        onClose={() => setIsTitleModalOpen(false)}
        currentLevel={stats?.level || 1}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode={authModalMode}
        onSuccessfulAuth={() => {
          setIsAuthModalOpen(false);
        }}
      />

      <GuestAscensionLockModal
        isOpen={isGuestAscensionLocked}
        stats={stats}
        onSignUp={() => {
          setAuthModalMode("signup");
          setIsAuthModalOpen(true);
        }}
        onSignIn={() => {
          setAuthModalMode("signin");
          setIsAuthModalOpen(true);
        }}
      />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

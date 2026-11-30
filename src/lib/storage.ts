import { 
  UserProfile, 
  UserStats, 
  DailyQuest, 
  QuestItem, 
  RoutineItem, 
  RoutineCompletion, 
  WaterLog, 
  WorkoutSession, 
  Achievement, 
  NotificationItem, 
  WearableConnection, 
  FeedbackItem,
  Rank
} from "../types";
import { MASTER_ACHIEVEMENTS_CATALOG, getRankFromLevel, getXpForLevel } from "./constants";
import {
  syncProfileToFirestore,
  syncStatsToFirestore,
  syncDailyQuestToFirestore,
  syncRoutineItemsToFirestore,
  syncRoutineCompletionToFirestore,
  syncWaterLogToFirestore,
  syncWorkoutSessionToFirestore,
  syncAchievementUnlockToFirestore,
  syncNotificationToFirestore,
  syncNotificationReadToFirestore,
  syncWearableToFirestore,
  syncXpLogToFirestore,
  submitFeedbackToFirestore,
} from "./firestoreSync";

const STORAGE_KEYS = {
  USERS: "xeron_users_db_v1",
  CURRENT_SESSION: "xeron_current_session_v1",
  PROFILES: "xeron_profiles_v1",
  STATS: "xeron_stats_v1",
  DAILY_QUESTS: "xeron_daily_quests_v1",
  ROUTINES: "xeron_routines_v1",
  ROUTINE_COMPLETIONS: "xeron_routine_completions_v1",
  WATER_LOGS: "xeron_water_logs_v1",
  WORKOUTS: "xeron_workouts_v1",
  ACHIEVEMENTS: "xeron_achievements_v1",
  NOTIFICATIONS: "xeron_notifications_v1",
  WEARABLES: "xeron_wearables_v1",
  FEEDBACK: "xeron_feedback_v1",
  XP_LOGS: "xeron_xp_logs_v1",
};

// Helper to safely get local storage JSON
function getStorageData<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultValue;
  } catch (e) {
    console.error(`Error reading ${key} from storage:`, e);
    return defaultValue;
  }
}

// Helper to safely set local storage JSON
function setStorageData<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error(`Error saving ${key} to storage:`, e);
  }
}

// Format date string YYYY-MM-DD in local time
export function getTodayDateString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Helper to compute calendar days difference between two YYYY-MM-DD date strings
export function getDaysDifference(dateStr1: string, dateStr2: string): number {
  if (!dateStr1 || !dateStr2) return 999;
  const [y1, m1, d1] = dateStr1.split("-").map(Number);
  const [y2, m2, d2] = dateStr2.split("-").map(Number);
  if (!y1 || !m1 || !d1 || !y2 || !m2 || !d2) return 999;
  const date1 = new Date(y1, m1 - 1, d1);
  const date2 = new Date(y2, m2 - 1, d2);
  const diffTime = date2.getTime() - date1.getTime();
  return Math.round(diffTime / (1000 * 60 * 60 * 24));
}

// Get ISO timestamp for local midnight expiration
export function getMidnightExpirationIso(): string {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d.toISOString();
}

// AUTH & SESSION MANAGEMENT
export function getStoredUsers(): { id: string; email: string; passwordHash: string; playerName: string }[] {
  return getStorageData(STORAGE_KEYS.USERS, []);
}

export function saveStoredUsers(users: { id: string; email: string; passwordHash: string; playerName: string }[]) {
  setStorageData(STORAGE_KEYS.USERS, users);
}

export function getCurrentSessionUserId(): string | null {
  return getStorageData<string | null>(STORAGE_KEYS.CURRENT_SESSION, null);
}

export function setCurrentSessionUserId(userId: string | null) {
  setStorageData(STORAGE_KEYS.CURRENT_SESSION, userId);
}

// PROFILES & STATS
export function getUserProfile(userId: string): UserProfile | null {
  const profiles = getStorageData<Record<string, UserProfile>>(STORAGE_KEYS.PROFILES, {});
  return profiles[userId] || null;
}

export function saveUserProfile(profile: UserProfile): Promise<void> {
  const updatedProfile: UserProfile = { ...profile, updatedAt: new Date().toISOString() };
  const profiles = getStorageData<Record<string, UserProfile>>(STORAGE_KEYS.PROFILES, {});
  profiles[profile.id] = updatedProfile;
  setStorageData(STORAGE_KEYS.PROFILES, profiles);
  return syncProfileToFirestore(updatedProfile);
}

export function getUserStats(userId: string): UserStats {
  const statsMap = getStorageData<Record<string, UserStats>>(STORAGE_KEYS.STATS, {});
  if (statsMap[userId]) {
    const s = statsMap[userId];
    let modified = false;

    const computedRank = getRankFromLevel(s.level);
    if (s.rank !== computedRank) {
      s.rank = computedRank;
      modified = true;
    }

    // Dynamic streak break check on app/data load
    const todayStr = getTodayDateString();
    if (s.lastActiveDate && s.lastActiveDate !== todayStr) {
      const diff = getDaysDifference(s.lastActiveDate, todayStr);
      if (diff > 1 && s.streakDays > 0) {
        // Missed yesterday! Automatically reset streak to 0 until today's activity is logged
        s.streakDays = 0;
        modified = true;

        try {
          sessionStorage.setItem(`xeron_streak_reset_${userId}`, "true");
        } catch (e) {}

        addNotification(userId, {
          id: `notif_streak_reset_${Date.now()}`,
          userId,
          title: "STREAK RESET",
          message: "Streak Reset: Missed yesterday's target. Start fresh today!",
          type: "streak",
          read: false,
          createdAt: new Date().toISOString(),
        });
      }
    }

    if (modified) {
      statsMap[userId] = s;
      setStorageData(STORAGE_KEYS.STATS, statsMap);
      void syncStatsToFirestore(s);
    }
    return s;
  }

  // Initial stats for new user
  const initialStats: UserStats = {
    userId,
    level: 1,
    rank: getRankFromLevel(1),
    xp: 0,
    xpForNextLevel: getXpForLevel(1),
    streakDays: 0,
    lastActiveDate: "",
    totalWorkoutsCompleted: 0,
    totalQuestsCompleted: 0,
    totalWaterGoalDays: 0,
    totalXpEarned: 0,
  };
  statsMap[userId] = initialStats;
  setStorageData(STORAGE_KEYS.STATS, statsMap);
  void syncStatsToFirestore(initialStats);
  return initialStats;
}

export function saveUserStats(stats: UserStats): void {
  const statsMap = getStorageData<Record<string, UserStats>>(STORAGE_KEYS.STATS, {});
  statsMap[stats.userId] = stats;
  setStorageData(STORAGE_KEYS.STATS, statsMap);
  void syncStatsToFirestore(stats);
}

export function recordUserActivity(userId: string): {
  streakIncremented: boolean;
  newStreak: number;
  reset: boolean;
} {
  if (!userId) return { streakIncremented: false, newStreak: 0, reset: false };

  const statsMap = getStorageData<Record<string, UserStats>>(STORAGE_KEYS.STATS, {});
  let stats = statsMap[userId];
  if (!stats) {
    stats = getUserStats(userId);
  }

  const todayStr = getTodayDateString();
  const lastActive = stats.lastActiveDate || "";

  if (lastActive === todayStr) {
    // Activity already logged today -> Maintain current streak
    return { streakIncremented: false, newStreak: stats.streakDays, reset: false };
  }

  const diff = getDaysDifference(lastActive, todayStr);
  let streakIncremented = false;
  let reset = false;

  if (diff === 1) {
    // Consecutive calendar day activity -> Increment streak +1
    stats.streakDays = (stats.streakDays || 0) + 1;
    stats.lastActiveDate = todayStr;
    streakIncremented = true;
  } else {
    // Missed 1+ calendar days or first activity ever -> Reset/start streak at 1
    stats.streakDays = 1;
    stats.lastActiveDate = todayStr;
    streakIncremented = true;
    reset = diff > 1;
  }

  saveUserStats(stats);

  try {
    sessionStorage.removeItem(`xeron_streak_reset_${userId}`);
  } catch (e) {}

  if (streakIncremented) {
    addNotification(userId, {
      id: `notif_streak_inc_${Date.now()}`,
      userId,
      title: "STREAK INCREMENTED!",
      message: `FLAME ON! You reached a ${stats.streakDays} DAY STREAK!`,
      type: "streak",
      read: false,
      createdAt: new Date().toISOString(),
    });
  }

  return { streakIncremented, newStreak: stats.streakDays, reset };
}

// XP & PROGRESSION ENGINE
export interface XPLogItem {
  id: string;
  userId: string;
  amount: number;
  sourceTitle: string;
  dateStr: string;
  createdAt: string;
}

export function getXpLogs(userId: string): XPLogItem[] {
  const xpMap = getStorageData<Record<string, XPLogItem[]>>(STORAGE_KEYS.XP_LOGS, {});
  return xpMap[userId] || [];
}

export function addXpLog(userId: string, amount: number, sourceTitle: string): void {
  if (amount <= 0) return;
  const xpMap = getStorageData<Record<string, XPLogItem[]>>(STORAGE_KEYS.XP_LOGS, {});
  const userLogs = xpMap[userId] || [];
  const newLog: XPLogItem = {
    id: `xp_log_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    userId,
    amount,
    sourceTitle,
    dateStr: getTodayDateString(),
    createdAt: new Date().toISOString(),
  };
  userLogs.unshift(newLog);
  xpMap[userId] = userLogs;
  setStorageData(STORAGE_KEYS.XP_LOGS, xpMap);
  void syncXpLogToFirestore(newLog);
}

export function addXpToUser(
  userId: string,
  amount: number,
  sourceTitle: string
): {
  newStats: UserStats;
  levelUp: boolean;
  rankUp: boolean;
  oldLevel: number;
  newLevel: number;
  oldRank: Rank;
  newRank: Rank;
} {
  if (amount > 0) {
    recordUserActivity(userId);
  }
  const stats = getUserStats(userId);
  const oldLevel = stats.level;
  const oldRank = getRankFromLevel(oldLevel);

  let currentXp = stats.xp + amount;
  let currentLevel = stats.level;
  let requiredForNext = getXpForLevel(currentLevel);
  let totalXp = stats.totalXpEarned + amount;

  // Level calculation
  while (currentXp >= requiredForNext) {
    currentXp -= requiredForNext;
    currentLevel += 1;
    requiredForNext = getXpForLevel(currentLevel);
  }

  const newRank = getRankFromLevel(currentLevel);
  const levelUp = currentLevel > oldLevel;
  const rankUp = newRank !== oldRank;

  const newStats: UserStats = {
    ...stats,
    level: currentLevel,
    rank: newRank,
    xp: currentXp,
    xpForNextLevel: requiredForNext,
    totalXpEarned: totalXp,
    lastActiveDate: getTodayDateString(),
  };

  saveUserStats(newStats);
  addXpLog(userId, amount, sourceTitle);

  // Add notification
  addNotification(userId, {
    id: `notif_xp_${Date.now()}`,
    userId,
    title: `+${amount} XP EARNED`,
    message: `Earned ${amount} XP from ${sourceTitle}. Keep pushing!`,
    type: "xp",
    read: false,
    createdAt: new Date().toISOString(),
  });

  if (levelUp) {
    addNotification(userId, {
      id: `notif_lvl_${Date.now()}`,
      userId,
      title: "LEVEL UP!",
      message: `Congratulations! You advanced from Level ${oldLevel} to Level ${currentLevel}!`,
      type: "level",
      read: false,
      createdAt: new Date().toISOString(),
    });
  }

  if (rankUp) {
    addNotification(userId, {
      id: `notif_rnk_${Date.now()}`,
      userId,
      title: "RANK UP!",
      message: `PRESTIGE ASCENSION! You achieved ${newRank} RANK status!`,
      type: "rank",
      read: false,
      createdAt: new Date().toISOString(),
    });
  }

  // Re-evaluate achievements
  evaluateAchievements(userId);

  return {
    newStats,
    levelUp,
    rankUp,
    oldLevel,
    newLevel: currentLevel,
    oldRank,
    newRank,
  };
}

// DAILY QUEST ENGINE
export function getDailyMovementTargets(userLevel: number): {
  stepTarget: number;
  runTargetKm: number;
  runTargetMins: number;
} {
  let stepTarget = 4000;
  let runTargetKm = 1.5;
  let runTargetMins = 10;

  if (userLevel <= 5) {
    const progress = Math.max(0, Math.min(1, (userLevel - 1) / 4));
    stepTarget = Math.round((3000 + progress * 2000) / 100) * 100;
    runTargetKm = Math.round((1.0 + progress * 0.5) * 10) / 10;
    runTargetMins = 10;
  } else if (userLevel <= 20) {
    const progress = Math.max(0, Math.min(1, (userLevel - 6) / 14));
    stepTarget = Math.round((6000 + progress * 2000) / 100) * 100;
    runTargetKm = Math.round((2.0 + progress * 1.5) * 10) / 10;
    runTargetMins = 15;
  } else if (userLevel <= 50) {
    const progress = Math.max(0, Math.min(1, (userLevel - 21) / 29));
    stepTarget = Math.round((9000 + progress * 3000) / 100) * 100;
    runTargetKm = Math.round((4.0 + progress * 2.0) * 10) / 10;
    runTargetMins = 25;
  } else {
    const cap = Math.min(100, userLevel);
    const progress = Math.max(0, Math.min(1, (cap - 51) / 49));
    stepTarget = Math.round((12000 + progress * 3000) / 100) * 100;
    runTargetKm = Math.round((7.0 + progress * 3.0) * 10) / 10;
    runTargetMins = 40;
  }

  return { stepTarget, runTargetKm, runTargetMins };
}

export function checkAndAutoCheckDailyQuests(userId: string): DailyQuest | null {
  if (!userId) return null;
  const todayStr = getTodayDateString();
  const questsMap = getStorageData<Record<string, Record<string, DailyQuest>>>(STORAGE_KEYS.DAILY_QUESTS, {});
  const userQuests = questsMap[userId] || {};
  const quest = userQuests[todayStr];

  if (!quest || quest.expired) return quest || null;

  const wearable = getWearableConnection(userId);
  const workouts = getWorkoutHistory(userId);

  const workoutDistanceKm = workouts.reduce((sum, w) => {
    if ((w as any).date === todayStr || (w.completedAt && todayStr === w.completedAt.split("T")[0])) {
      return sum + (w.distanceKm || 0);
    }
    return sum;
  }, 0);

  const totalSteps = wearable.stepsToday || 0;
  const totalDistanceKm = Math.max(wearable.distanceKmToday || 0, workoutDistanceKm);

  let updated = false;

  quest.items.forEach((item) => {
    if (item.completed) return;

    if (item.id === "q_item_walking" || item.category === "walking" || item.unit === "steps") {
      if (totalSteps >= item.target) {
        completeQuestItem(userId, quest.id, item.id);
        updated = true;
      }
    }

    if (item.id === "q_item_running" || item.category === "running" || item.unit === "km") {
      if (totalDistanceKm >= item.target) {
        completeQuestItem(userId, quest.id, item.id);
        updated = true;
      }
    }
  });

  if (updated) {
    const reloadedMap = getStorageData<Record<string, Record<string, DailyQuest>>>(STORAGE_KEYS.DAILY_QUESTS, {});
    return reloadedMap[userId]?.[todayStr] || quest;
  }

  return quest;
}

export function getDailyQuestForToday(userId: string, userLevel = 1, equipment: string[] = []): DailyQuest {
  const questsMap = getStorageData<Record<string, Record<string, DailyQuest>>>(STORAGE_KEYS.DAILY_QUESTS, {});
  const userQuests = questsMap[userId] || {};
  const todayStr = getTodayDateString();

  const movementTargets = getDailyMovementTargets(userLevel);
  const multiplier = Math.min(3, 1 + (userLevel - 1) * 0.15);

  if (userQuests[todayStr]) {
    const existing = userQuests[todayStr];
    // Check expiration
    const now = new Date();
    const expiresAt = new Date(existing.expiresAt);
    if (now > expiresAt && !existing.expired) {
      existing.expired = true;
      userQuests[todayStr] = existing;
      questsMap[userId] = userQuests;
      setStorageData(STORAGE_KEYS.DAILY_QUESTS, questsMap);
      void syncDailyQuestToFirestore(existing);
    }

    // Ensure level-scaled Walking and Running items exist in today's quest if loaded from earlier state
    let modified = false;

    if (!existing.items.some((i) => i.id === "q_item_walking")) {
      existing.items.splice(3, 0, {
        id: "q_item_walking",
        name: `Achieve ${movementTargets.stepTarget.toLocaleString()} Daily Steps (Power Walk)`,
        target: movementTargets.stepTarget,
        unit: "steps",
        xpReward: Math.round(40 * multiplier),
        instructions: `Level ${userLevel} walking target. Track via wearable sync or log daily steps in Wearables.`,
        completed: false,
        category: "walking",
      });
      modified = true;
    }

    if (!existing.items.some((i) => i.id === "q_item_running")) {
      existing.items.splice(4, 0, {
        id: "q_item_running",
        name: `Run / Jog ${movementTargets.runTargetKm} km (or ${movementTargets.runTargetMins} Min Cardio)`,
        target: movementTargets.runTargetKm,
        unit: "km",
        xpReward: Math.round(45 * multiplier),
        instructions: `Level ${userLevel} cardio sprint. Auto-completes when wearable distance or running workout is logged.`,
        completed: false,
        category: "running",
      });
      modified = true;
    }

    if (modified) {
      existing.totalXpAvailable = existing.items.reduce((sum, item) => sum + item.xpReward, 0);
      userQuests[todayStr] = existing;
      questsMap[userId] = userQuests;
      setStorageData(STORAGE_KEYS.DAILY_QUESTS, questsMap);
      void syncDailyQuestToFirestore(existing);
    }

    checkAndAutoCheckDailyQuests(userId);

    const reloadedMap = getStorageData<Record<string, Record<string, DailyQuest>>>(STORAGE_KEYS.DAILY_QUESTS, {});
    return reloadedMap[userId]?.[todayStr] || existing;
  }

  // Generate personalized daily quests scaled by user level & equipment
  const pushupCount = Math.round(10 * multiplier);
  const squatCount = Math.round(15 * multiplier);
  const plankSeconds = Math.round(30 * multiplier);
  const waterTargetMl = Math.round(2000 * Math.min(1.5, 1 + userLevel * 0.05));

  const items: QuestItem[] = [
    {
      id: "q_item_pushups",
      name: `Execute ${pushupCount} Standard Push-ups`,
      target: pushupCount,
      unit: "reps",
      xpReward: Math.round(40 * multiplier),
      instructions: "Keep core locked in plank line and lower chest to 1 inch above ground.",
      completed: false,
      category: "workout",
    },
    {
      id: "q_item_squats",
      name: `Complete ${squatCount} Air Squats`,
      target: squatCount,
      unit: "reps",
      xpReward: Math.round(35 * multiplier),
      instructions: "Thighs parallel to floor, drive through heels.",
      completed: false,
      category: "workout",
    },
    {
      id: "q_item_plank",
      name: `Hold ${plankSeconds}s Core Plank`,
      target: plankSeconds,
      unit: "seconds",
      xpReward: Math.round(45 * multiplier),
      instructions: "Rigid forearm plank, squeeze glutes and brace core.",
      completed: false,
      category: "discipline",
    },
    {
      id: "q_item_walking",
      name: `Achieve ${movementTargets.stepTarget.toLocaleString()} Daily Steps (Power Walk)`,
      target: movementTargets.stepTarget,
      unit: "steps",
      xpReward: Math.round(40 * multiplier),
      instructions: `Level ${userLevel} walking target. Track via wearable sync or log daily steps in Wearables.`,
      completed: false,
      category: "walking",
    },
    {
      id: "q_item_running",
      name: `Run / Jog ${movementTargets.runTargetKm} km (or ${movementTargets.runTargetMins} Min Cardio)`,
      target: movementTargets.runTargetKm,
      unit: "km",
      xpReward: Math.round(45 * multiplier),
      instructions: `Level ${userLevel} cardio sprint. Auto-completes when wearable distance or running workout is logged.`,
      completed: false,
      category: "running",
    },
    {
      id: "q_item_water",
      name: `Hydration Target (${Math.round(waterTargetMl / 1000 * 10) / 10}L)`,
      target: waterTargetMl,
      unit: "ml",
      xpReward: 30,
      instructions: "Log your daily water intake in the Water Tracker section.",
      completed: false,
      category: "hydration",
    },
    {
      id: "q_item_routine",
      name: "Complete 3 Daily Routine Items",
      target: 3,
      unit: "items",
      xpReward: 30,
      instructions: "Check off your scheduled timetable items in My Routine.",
      completed: false,
      category: "routine",
    },
  ];

  const totalXpAvailable = items.reduce((sum, item) => sum + item.xpReward, 0);

  const newQuest: DailyQuest = {
    id: `quest_${userId}_${todayStr}`,
    userId,
    date: todayStr,
    items,
    expiresAt: getMidnightExpirationIso(),
    expired: false,
    totalXpAvailable,
    xpClaimed: 0,
    allCompleted: false,
  };

  userQuests[todayStr] = newQuest;
  questsMap[userId] = userQuests;
  setStorageData(STORAGE_KEYS.DAILY_QUESTS, questsMap);
  void syncDailyQuestToFirestore(newQuest);

  checkAndAutoCheckDailyQuests(userId);

  const reloadedMap = getStorageData<Record<string, Record<string, DailyQuest>>>(STORAGE_KEYS.DAILY_QUESTS, {});
  return reloadedMap[userId]?.[todayStr] || newQuest;
}

export function completeQuestItem(
  userId: string,
  questId: string,
  itemId: string
): { quest: DailyQuest; xpAwarded: number; levelUp: boolean; rankUp: boolean } | null {
  const questsMap = getStorageData<Record<string, Record<string, DailyQuest>>>(STORAGE_KEYS.DAILY_QUESTS, {});
  const userQuests = questsMap[userId] || {};
  const todayStr = getTodayDateString();
  const quest = userQuests[todayStr];

  if (!quest || quest.expired) {
    return null; // Cannot award XP if expired
  }

  const itemIndex = quest.items.findIndex((i) => i.id === itemId);
  if (itemIndex === -1 || quest.items[itemIndex].completed) {
    return null; // Already completed or not found
  }

  quest.items[itemIndex].completed = true;
  const xpReward = quest.items[itemIndex].xpReward;
  quest.xpClaimed += xpReward;

  const allDone = quest.items.every((i) => i.completed);
  quest.allCompleted = allDone;

  userQuests[todayStr] = quest;
  questsMap[userId] = userQuests;
  setStorageData(STORAGE_KEYS.DAILY_QUESTS, questsMap);
  void syncDailyQuestToFirestore(quest);

  // Award XP
  const xpResult = addXpToUser(userId, xpReward, `Daily Quest: ${quest.items[itemIndex].name}`);

  // Increment quest stats
  const stats = getUserStats(userId);
  stats.totalQuestsCompleted += 1;
  saveUserStats(stats);

  addNotification(userId, {
    id: `notif_q_${Date.now()}`,
    userId,
    title: "DAILY QUEST COMPLETED",
    message: `Completed "${quest.items[itemIndex].name}" (+${xpReward} XP)!`,
    type: "quest",
    read: false,
    createdAt: new Date().toISOString(),
  });

  return {
    quest,
    xpAwarded: xpReward,
    levelUp: xpResult.levelUp,
    rankUp: xpResult.rankUp,
  };
}

export function toggleQuestItem(
  userId: string,
  questId: string,
  itemId: string
): { quest: DailyQuest; xpAwarded: number; levelUp: boolean; rankUp: boolean } | null {
  const questsMap = getStorageData<Record<string, Record<string, DailyQuest>>>(STORAGE_KEYS.DAILY_QUESTS, {});
  const userQuests = questsMap[userId] || {};
  const todayStr = getTodayDateString();
  const quest = userQuests[todayStr];

  if (!quest || quest.expired) {
    return null;
  }

  const itemIndex = quest.items.findIndex((i) => i.id === itemId);
  if (itemIndex === -1) {
    return null;
  }

  const item = quest.items[itemIndex];
  if (item.completed) {
    // Uncomplete item
    item.completed = false;
    quest.xpClaimed = Math.max(0, quest.xpClaimed - item.xpReward);
    quest.allCompleted = false;

    userQuests[todayStr] = quest;
    questsMap[userId] = userQuests;
    setStorageData(STORAGE_KEYS.DAILY_QUESTS, questsMap);
    void syncDailyQuestToFirestore(quest);

    return {
      quest,
      xpAwarded: 0,
      levelUp: false,
      rankUp: false,
    };
  } else {
    // Complete item
    return completeQuestItem(userId, questId, itemId);
  }
}

// MY ROUTINE CRUD & COMPLETION
export function convertTimeToMinutes(timeStr: string): number {
  if (!timeStr) return 0;

  const str = timeStr.trim().toUpperCase();
  const isPM = str.includes("PM");
  const isAM = str.includes("AM");

  const cleanStr = str.replace(/AM|PM/g, "").trim();
  const parts = cleanStr.split(":");

  let hours = parseInt(parts[0], 10);
  let minutes = parts[1] ? parseInt(parts[1], 10) : 0;

  if (isNaN(hours)) hours = 0;
  if (isNaN(minutes)) minutes = 0;

  if (isPM) {
    if (hours < 12) hours += 12;
  } else if (isAM) {
    if (hours === 12) hours = 0;
  }

  return hours * 60 + minutes;
}

export function sortRoutineItems(items: RoutineItem[]): RoutineItem[] {
  return [...items].sort((a, b) => convertTimeToMinutes(a.time) - convertTimeToMinutes(b.time));
}

export function getRoutineItems(userId: string): RoutineItem[] {
  const routinesMap = getStorageData<Record<string, RoutineItem[]>>(STORAGE_KEYS.ROUTINES, {});
  if (routinesMap[userId] && routinesMap[userId].length > 0) {
    return sortRoutineItems(routinesMap[userId]);
  }

  // Default timetable template
  const defaultRoutine: RoutineItem[] = [
    { id: "rtn_wake", userId, time: "07:00 AM", title: "Wake Up & Hydrate", category: "Wake Up", iconName: "Sun", notes: "Drink 500ml water immediately", enabled: true, reminderEnabled: true, reminderTime: "07:00", order: 1 },
    { id: "rtn_bkf", userId, time: "08:00 AM", title: "Power Breakfast", category: "Breakfast", iconName: "Coffee", notes: "High protein & complex carbs", enabled: true, reminderEnabled: true, reminderTime: "08:00", order: 2 },
    { id: "rtn_water_am", userId, time: "10:30 AM", title: "Mid-Morning Hydration", category: "Water", iconName: "Droplet", notes: "500ml water refuel", enabled: true, reminderEnabled: true, reminderTime: "10:30", order: 3 },
    { id: "rtn_lunch", userId, time: "01:00 PM", title: "Clean Energy Lunch", category: "Lunch", iconName: "Utensils", notes: "Lean protein, greens & avocado", enabled: true, reminderEnabled: true, reminderTime: "13:00", order: 4 },
    { id: "rtn_workout", userId, time: "05:30 PM", title: "XERON Training Session", category: "Workout", iconName: "Dumbbell", notes: "Focus on form and intensity", enabled: true, reminderEnabled: true, reminderTime: "17:30", order: 5 },
    { id: "rtn_dinner", userId, time: "07:30 PM", title: "Anabolic Recovery Dinner", category: "Dinner", iconName: "UtensilsCrossed", notes: "Post-workout recovery meal", enabled: true, reminderEnabled: true, reminderTime: "19:30", order: 6 },
    { id: "rtn_stretch", userId, time: "09:30 PM", title: "Night Mobility & Stretching", category: "Stretching", iconName: "Activity", notes: "10 mins diaphragmatic breathing & lats stretch", enabled: true, reminderEnabled: false, reminderTime: "21:30", order: 7 },
    { id: "rtn_sleep", userId, time: "11:00 PM", title: "Deep Recovery Sleep", category: "Sleep", iconName: "Moon", notes: "Target 8 hours deep sleep", enabled: true, reminderEnabled: true, reminderTime: "23:00", order: 8 },
  ];

  const sortedDefault = sortRoutineItems(defaultRoutine);
  routinesMap[userId] = sortedDefault;
  setStorageData(STORAGE_KEYS.ROUTINES, routinesMap);
  void syncRoutineItemsToFirestore(userId, sortedDefault, []);
  return sortedDefault;
}

export function saveRoutineItems(userId: string, items: RoutineItem[]): void {
  const sorted = sortRoutineItems(items);
  const routinesMap = getStorageData<Record<string, RoutineItem[]>>(STORAGE_KEYS.ROUTINES, {});
  const previousIds = (routinesMap[userId] || []).map((i) => i.id);
  routinesMap[userId] = sorted;
  setStorageData(STORAGE_KEYS.ROUTINES, routinesMap);
  void syncRoutineItemsToFirestore(userId, sorted, previousIds);
}

export function getRoutineCompletions(userId: string, dateStr: string): string[] {
  const completionsMap = getStorageData<Record<string, Record<string, string[]>>>(STORAGE_KEYS.ROUTINE_COMPLETIONS, {});
  return completionsMap[userId]?.[dateStr] || [];
}

export function toggleRoutineCompletion(userId: string, itemId: string, dateStr: string): string[] {
  const completionsMap = getStorageData<Record<string, Record<string, string[]>>>(STORAGE_KEYS.ROUTINE_COMPLETIONS, {});
  if (!completionsMap[userId]) completionsMap[userId] = {};

  const currentList = completionsMap[userId][dateStr] || [];
  let updatedList: string[];

  if (currentList.includes(itemId)) {
    updatedList = currentList.filter((id) => id !== itemId);
  } else {
    updatedList = [...currentList, itemId];
    // Award minor XP for completing routine item
    addXpToUser(userId, 10, "Routine Completion");
  }

  completionsMap[userId][dateStr] = updatedList;
  setStorageData(STORAGE_KEYS.ROUTINE_COMPLETIONS, completionsMap);
  void syncRoutineCompletionToFirestore(userId, dateStr, updatedList);
  return updatedList;
}

// WATER TRACKER
export function getWaterLogForToday(userId: string, targetMl = 2500): WaterLog {
  const waterMap = getStorageData<Record<string, Record<string, WaterLog>>>(STORAGE_KEYS.WATER_LOGS, {});
  const userWater = waterMap[userId] || {};
  const todayStr = getTodayDateString();

  if (userWater[todayStr]) {
    return userWater[todayStr];
  }

  const newLog: WaterLog = {
    id: `water_${userId}_${todayStr}`,
    userId,
    date: todayStr,
    amountMl: 0,
    targetMl,
    logs: [],
  };

  userWater[todayStr] = newLog;
  waterMap[userId] = userWater;
  setStorageData(STORAGE_KEYS.WATER_LOGS, waterMap);
  void syncWaterLogToFirestore(newLog);
  return newLog;
}

export function addWaterIntake(
  userId: string,
  amountMl: number,
  targetMl = 2500
): { waterLog: WaterLog; goalReachedNow: boolean } {
  const waterMap = getStorageData<Record<string, Record<string, WaterLog>>>(STORAGE_KEYS.WATER_LOGS, {});
  if (!waterMap[userId]) waterMap[userId] = {};
  const todayStr = getTodayDateString();
  const currentLog = getWaterLogForToday(userId, targetMl);

  const prevAmount = currentLog.amountMl;
  const newAmount = prevAmount + amountMl;
  const goalReachedNow = prevAmount < targetMl && newAmount >= targetMl;

  const updatedLog: WaterLog = {
    ...currentLog,
    amountMl: newAmount,
    targetMl,
    logs: [
      ...currentLog.logs,
      { time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), amountMl },
    ],
  };

  waterMap[userId][todayStr] = updatedLog;
  setStorageData(STORAGE_KEYS.WATER_LOGS, waterMap);
  void syncWaterLogToFirestore(updatedLog);

  if (goalReachedNow) {
    const stats = getUserStats(userId);
    stats.totalWaterGoalDays += 1;
    saveUserStats(stats);

    addXpToUser(userId, 50, "Daily Hydration Goal Reached");

    addNotification(userId, {
      id: `notif_h2o_${Date.now()}`,
      userId,
      title: "HYDRATION GOAL COMPLETED!",
      message: `You reached your daily water target of ${targetMl}ml (+50 XP)!`,
      type: "water",
      read: false,
      createdAt: new Date().toISOString(),
    });
  }

  return { waterLog: updatedLog, goalReachedNow };
}

export function resetWaterIntake(userId: string, targetMl = 2500): WaterLog {
  const waterMap = getStorageData<Record<string, Record<string, WaterLog>>>(STORAGE_KEYS.WATER_LOGS, {});
  if (!waterMap[userId]) waterMap[userId] = {};
  const todayStr = getTodayDateString();
  const resetLog: WaterLog = {
    id: `water_${userId}_${todayStr}`,
    userId,
    date: todayStr,
    amountMl: 0,
    targetMl,
    logs: [],
  };
  waterMap[userId][todayStr] = resetLog;
  setStorageData(STORAGE_KEYS.WATER_LOGS, waterMap);
  void syncWaterLogToFirestore(resetLog);
  return resetLog;
}

// WORKOUT SESSION LOGGING
export function getWorkoutHistory(userId: string): WorkoutSession[] {
  const workoutsMap = getStorageData<Record<string, WorkoutSession[]>>(STORAGE_KEYS.WORKOUTS, {});
  return workoutsMap[userId] || [];
}

export function saveWorkoutSession(userId: string, session: WorkoutSession) {
  // If cardio or running and distanceKm is missing, estimate distance from duration
  if (!session.distanceKm && (/run|jog|sprint|treadmill|cardio|walk/i.test(session.exerciseName || "") || session.category === "Cardio")) {
    session.distanceKm = Math.round(((session.durationMins || 10) * 0.15) * 10) / 10 || 1.5;
  }

  const workoutsMap = getStorageData<Record<string, WorkoutSession[]>>(STORAGE_KEYS.WORKOUTS, {});
  const userWorkouts = workoutsMap[userId] || [];
  userWorkouts.unshift(session);
  workoutsMap[userId] = userWorkouts;
  setStorageData(STORAGE_KEYS.WORKOUTS, workoutsMap);
  void syncWorkoutSessionToFirestore(session);

  // Update user stats
  const stats = getUserStats(userId);
  stats.totalWorkoutsCompleted += 1;
  saveUserStats(stats);

  // Check and auto-complete daily quests (e.g. running or walking quest)
  checkAndAutoCheckDailyQuests(userId);

  // Award XP
  const xpResult = addXpToUser(userId, session.xpEarned, `Workout: ${session.exerciseName}`);

  addNotification(userId, {
    id: `notif_wo_${Date.now()}`,
    userId,
    title: "WORKOUT COMPLETED",
    message: `Logged ${session.exerciseName} (${session.setsCompleted} sets, +${session.xpEarned} XP)!`,
    type: "workout",
    read: false,
    createdAt: new Date().toISOString(),
  });

  return xpResult;
}

// ACHIEVEMENTS ENGINE
export function getUserAchievements(userId: string): Achievement[] {
  const userAchievementsMap = getStorageData<Record<string, Achievement[]>>(STORAGE_KEYS.ACHIEVEMENTS, {});
  if (userAchievementsMap[userId] && userAchievementsMap[userId].length > 0) {
    const existing = userAchievementsMap[userId];
    if (existing.length < MASTER_ACHIEVEMENTS_CATALOG.length) {
      const existingIds = new Set(existing.map((a) => a.id));
      const missing = MASTER_ACHIEVEMENTS_CATALOG.filter((a) => !existingIds.has(a.id)).map((a) => ({ ...a }));
      const merged = [...existing, ...missing];
      userAchievementsMap[userId] = merged;
      setStorageData(STORAGE_KEYS.ACHIEVEMENTS, userAchievementsMap);
      return merged;
    }
    return existing;
  }

  // Clone master catalog
  const initialAchievements = MASTER_ACHIEVEMENTS_CATALOG.map((ach) => ({ ...ach }));
  userAchievementsMap[userId] = initialAchievements;
  setStorageData(STORAGE_KEYS.ACHIEVEMENTS, userAchievementsMap);
  return initialAchievements;
}

export function evaluateAchievements(userId: string): Achievement[] {
  const achievements = getUserAchievements(userId);
  const stats = getUserStats(userId);
  const workouts = getWorkoutHistory(userId);
  let updated = false;

  for (const ach of achievements) {
    if (ach.unlocked) continue;

    let currentProgress = 0;
    let isUnlocked = false;

    switch (ach.reqType) {
      case "level":
        currentProgress = stats.level;
        isUnlocked = stats.level >= (ach.reqValue as number);
        break;
      case "rank":
        const rankOrder: Rank[] = ["E", "D", "C", "B", "A", "S", "S-RANK", "XERON TITAN", "SS", "ASCENDED"];
        const userIndex = rankOrder.indexOf(stats.rank);
        let reqValRank = ach.reqValue as Rank;
        if ((reqValRank as string) === "S-Rank" || (reqValRank as string) === "S-Rank Sovereign") reqValRank = "S";
        const reqIndex = rankOrder.indexOf(reqValRank);
        currentProgress = userIndex >= reqIndex ? 1 : 0;
        isUnlocked = userIndex >= reqIndex;
        break;
      case "workout_count":
        currentProgress = stats.totalWorkoutsCompleted;
        isUnlocked = stats.totalWorkoutsCompleted >= (ach.reqValue as number);
        break;
      case "quest_count":
        currentProgress = stats.totalQuestsCompleted;
        isUnlocked = stats.totalQuestsCompleted >= (ach.reqValue as number);
        break;
      case "streak_days":
        currentProgress = stats.streakDays;
        isUnlocked = stats.streakDays >= (ach.reqValue as number);
        break;
      case "water_days":
        currentProgress = stats.totalWaterGoalDays;
        isUnlocked = stats.totalWaterGoalDays >= (ach.reqValue as number);
        break;
      case "routine_days":
        currentProgress = Math.min(ach.maxProgress, stats.totalQuestsCompleted);
        isUnlocked = currentProgress >= (ach.reqValue as number);
        break;
      case "exercise_count":
        const distinctEx = new Set(workouts.map((w) => w.exerciseId)).size;
        currentProgress = distinctEx;
        isUnlocked = distinctEx >= (ach.reqValue as number);
        break;
      case "total_xp":
        currentProgress = stats.totalXpEarned;
        isUnlocked = stats.totalXpEarned >= (ach.reqValue as number);
        break;
      case "total_reps":
        const totalRepsSum = workouts.reduce((sum, w) => {
          if (w.totalRepsCompleted) return sum + w.totalRepsCompleted;
          if (w.repsOrSecondsCompleted) return sum + w.repsOrSecondsCompleted;
          return sum + ((w.setsCompleted || 1) * 10);
        }, 0);
        currentProgress = totalRepsSum;
        isUnlocked = totalRepsSum >= (ach.reqValue as number);
        break;
      case "water_ml":
        const waterMap = getStorageData<Record<string, Record<string, WaterLog>>>(STORAGE_KEYS.WATER_LOGS, {});
        const userWater = waterMap[userId] || {};
        let totalWaterMlSum = 0;
        Object.values(userWater).forEach((log) => {
          totalWaterMlSum += log.amountMl || 0;
        });
        currentProgress = totalWaterMlSum;
        isUnlocked = totalWaterMlSum >= (ach.reqValue as number);
        break;
    }

    ach.progress = Math.min(ach.maxProgress, currentProgress);

    if (isUnlocked && !ach.unlocked) {
      ach.unlocked = true;
      ach.unlockedAt = new Date().toISOString();
      updated = true;
      void syncAchievementUnlockToFirestore(userId, ach.id, ach.unlockedAt);

      // Add Notification
      addNotification(userId, {
        id: `notif_ach_${Date.now()}_${ach.id}`,
        userId,
        title: "ACHIEVEMENT UNLOCKED!",
        message: `Unlocked "${ach.title}" - ${ach.description}`,
        type: "achievement",
        read: false,
        createdAt: new Date().toISOString(),
      });
    }
  }

  if (updated) {
    const userAchievementsMap = getStorageData<Record<string, Achievement[]>>(STORAGE_KEYS.ACHIEVEMENTS, {});
    userAchievementsMap[userId] = achievements;
    setStorageData(STORAGE_KEYS.ACHIEVEMENTS, userAchievementsMap);
  }

  return achievements;
}

// NOTIFICATIONS
export function getNotifications(userId: string): NotificationItem[] {
  const notifMap = getStorageData<Record<string, NotificationItem[]>>(STORAGE_KEYS.NOTIFICATIONS, {});
  return notifMap[userId] || [];
}

export function addNotification(userId: string, notification: NotificationItem): void {
  const uniqueNotif: NotificationItem = {
    ...notification,
    id: `${notification.id}_${Math.random().toString(36).slice(2, 6)}`,
  };
  const notifMap = getStorageData<Record<string, NotificationItem[]>>(STORAGE_KEYS.NOTIFICATIONS, {});
  const userNotifs = notifMap[userId] || [];
  userNotifs.unshift(uniqueNotif);
  notifMap[userId] = userNotifs.slice(0, 50); // Keep last 50
  setStorageData(STORAGE_KEYS.NOTIFICATIONS, notifMap);
  void syncNotificationToFirestore(uniqueNotif);
}

export function markNotificationRead(userId: string, notifId: string): void {
  const notifMap = getStorageData<Record<string, NotificationItem[]>>(STORAGE_KEYS.NOTIFICATIONS, {});
  const userNotifs = notifMap[userId] || [];
  const target = userNotifs.find((n) => n.id === notifId);
  if (target) {
    target.read = true;
    setStorageData(STORAGE_KEYS.NOTIFICATIONS, notifMap);
    void syncNotificationReadToFirestore(userId, notifId);
  }
}

// WEARABLES
export function getWearableConnection(userId: string): WearableConnection {
  const wearablesMap = getStorageData<Record<string, WearableConnection>>(STORAGE_KEYS.WEARABLES, {});
  if (wearablesMap[userId]) {
    return wearablesMap[userId];
  }

  const initialWearable: WearableConnection = {
    userId,
    provider: "health_connect",
    providerName: "Android Health Connect / Google Fit",
    connected: false,
    stepsToday: 0,
    caloriesBurnedToday: 0,
    activeMinutesToday: 0,
    distanceKmToday: 0,
    latestHeartRateBpm: 0,
  };
  wearablesMap[userId] = initialWearable;
  setStorageData(STORAGE_KEYS.WEARABLES, wearablesMap);
  return initialWearable;
}

export function saveWearableConnection(userId: string, data: WearableConnection): void {
  const wearablesMap = getStorageData<Record<string, WearableConnection>>(STORAGE_KEYS.WEARABLES, {});
  wearablesMap[userId] = data;
  setStorageData(STORAGE_KEYS.WEARABLES, wearablesMap);
  void syncWearableToFirestore(data);

  // Auto-check walking/running daily quests when wearable data is updated
  checkAndAutoCheckDailyQuests(userId);
}

// FEEDBACK
export function saveFeedbackItem(feedback: FeedbackItem): Promise<void> {
  const feedbacks = getStorageData<FeedbackItem[]>(STORAGE_KEYS.FEEDBACK, []);
  feedbacks.unshift(feedback);
  setStorageData(STORAGE_KEYS.FEEDBACK, feedbacks);
  return submitFeedbackToFirestore(feedback);
}

// DAILY ACTIVITY & PROGRESS ANALYTICS AGGREGATOR
export function getDailyUserActivityByDate(userId: string, dateStr: string): { xp: number; mins: number } {
  if (!userId) return { xp: 0, mins: 0 };

  // 1. Workouts duration & workout XP on dateStr
  const workouts = getWorkoutHistory(userId);
  const dayWorkouts = workouts.filter((w) => {
    if ((w as any).date === dateStr) return true;
    if (!w.completedAt) return false;
    const d = new Date(w.completedAt);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const dStr = `${year}-${month}-${day}`;
    return dStr === dateStr;
  });

  const mins = dayWorkouts.reduce((sum, w) => sum + (w.durationMins || 0), 0);
  const workoutXp = dayWorkouts.reduce((sum, w) => sum + (w.xpEarned || 0), 0);

  // 2. XP logs on dateStr
  const xpLogs = getXpLogs(userId);
  const dayXpLogs = xpLogs.filter((x) => x.dateStr === dateStr);
  const xpLogsTotal = dayXpLogs.reduce((sum, x) => sum + x.amount, 0);

  // 3. Daily Quests XP on dateStr
  const questsMap = getStorageData<Record<string, Record<string, DailyQuest>>>(STORAGE_KEYS.DAILY_QUESTS, {});
  const userQuests = questsMap[userId] || {};
  const dayQuest = userQuests[dateStr];
  let questXp = 0;
  if (dayQuest && dayQuest.items) {
    questXp = dayQuest.items.filter((i) => i.completed).reduce((sum, i) => sum + i.xpReward, 0);
  }

  // 4. Routine Completions XP on dateStr
  const completions = getRoutineCompletions(userId, dateStr);
  const routineXp = completions.length * 10;

  // 5. Water Goal XP on dateStr
  const waterMap = getStorageData<Record<string, Record<string, WaterLog>>>(STORAGE_KEYS.WATER_LOGS, {});
  const dayWater = waterMap[userId]?.[dateStr];
  let waterXp = 0;
  if (dayWater && dayWater.amountMl >= dayWater.targetMl && dayWater.amountMl > 0) {
    waterXp = 50;
  }

  const calculatedXpFromComponents = workoutXp + questXp + routineXp + waterXp;
  const xp = Math.max(xpLogsTotal, calculatedXpFromComponents);

  return { xp, mins };
}

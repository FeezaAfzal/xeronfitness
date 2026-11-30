import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  Unsubscribe,
  updateDoc,
  limit,
} from "firebase/firestore";
import { auth, db } from "./firebase";
import { handleFirestoreError, OperationType } from "./firestoreError";
import {
  Achievement,
  DailyQuest,
  FeedbackItem,
  NotificationItem,
  RoutineItem,
  UserProfile,
  UserStats,
  WaterLog,
  WearableConnection,
  WorkoutSession,
} from "../types";
import type { XPLogItem } from "./storage";
import { MASTER_ACHIEVEMENTS_CATALOG } from "./constants";

const STORAGE_KEYS = {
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
  XP_LOGS: "xeron_xp_logs_v1",
};

function readCache<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeCache<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn(`Failed writing cache key ${key}:`, e);
  }
}

function clamp(val: number, min: number, max: number, fallback: number): number {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function safeStr(val: unknown, maxLen: number, fallback = ""): string {
  const str = typeof val === "string" ? val : val == null ? fallback : String(val);
  return str.slice(0, maxLen);
}

function safeId(val: unknown, maxLen = 128): string {
  const cleaned = safeStr(val, maxLen).replace(/[^a-zA-Z0-9_\-]/g, "_");
  return cleaned || `id_${Date.now()}`;
}

function toIsoString(val: unknown, fallback = new Date().toISOString()): string {
  if (!val) return fallback;
  if (typeof val === "string") return val;
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (typeof (val as any)?.toDate === "function") {
    return (val as any).toDate().toISOString();
  }
  return fallback;
}

export function canSyncToFirestore(userId: string): boolean {
  const current = auth.currentUser;
  if (!current || !userId || current.uid !== userId) return false;
  return Boolean(current.emailVerified || current.isAnonymous);
}

function sanitizeProfileForCreate(profile: UserProfile) {
  return {
    id: safeId(profile.id, 128),
    email: safeStr(profile.email || "athlete@xeron.fit", 254),
    playerName: safeStr(profile.playerName?.trim() || "Warrior", 80),
    age: clamp(profile.age, 10, 120, 24),
    heightCm: clamp(profile.heightCm, 50, 300, 175),
    weightKg: clamp(profile.weightKg, 20, 400, 70),
    fitnessLevel: (["Beginner", "Intermediate", "Advanced", "Elite", "Athlete"].includes(
      profile.fitnessLevel
    )
      ? profile.fitnessLevel
      : "Intermediate") as UserProfile["fitnessLevel"],
    fitnessGoals: (Array.isArray(profile.fitnessGoals) && profile.fitnessGoals.length > 0
      ? profile.fitnessGoals
      : ["General Fitness"]
    )
      .slice(0, 10)
      .map((g) => safeStr(g, 64)),
    location: safeStr(profile.location || "Global", 120),
    availableEquipment: (Array.isArray(profile.availableEquipment) &&
    profile.availableEquipment.length > 0
      ? profile.availableEquipment
      : ["Bodyweight"]
    )
      .slice(0, 15)
      .map((e) => safeStr(e, 64)),
    workoutDurationMins: clamp(profile.workoutDurationMins, 5, 480, 45),
    preferredWorkoutTime: safeStr(profile.preferredWorkoutTime || "17:30", 20),
    wakeTime: safeStr(profile.wakeTime || "07:00", 20),
    sleepTime: safeStr(profile.sleepTime || "23:00", 20),
    waterGoalMl: clamp(profile.waterGoalMl, 250, 15000, 2500),
    activityInfo: safeStr(profile.activityInfo || "Moderate daily activity", 300),
    ...(profile.culturalFoodPref !== undefined
      ? { culturalFoodPref: safeStr(profile.culturalFoodPref, 100) }
      : {}),
    ...(profile.avatarUrl ? { avatarUrl: safeStr(profile.avatarUrl, 500) } : {}),
    isGuest: Boolean(profile.isGuest),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

function sanitizeProfileForUpdate(profile: UserProfile) {
  return {
    email: safeStr(profile.email || "athlete@xeron.fit", 254),
    playerName: safeStr(profile.playerName?.trim() || "Warrior", 80),
    age: clamp(profile.age, 10, 120, 24),
    heightCm: clamp(profile.heightCm, 50, 300, 175),
    weightKg: clamp(profile.weightKg, 20, 400, 70),
    fitnessLevel: (["Beginner", "Intermediate", "Advanced", "Elite", "Athlete"].includes(
      profile.fitnessLevel
    )
      ? profile.fitnessLevel
      : "Intermediate") as UserProfile["fitnessLevel"],
    fitnessGoals: (Array.isArray(profile.fitnessGoals) && profile.fitnessGoals.length > 0
      ? profile.fitnessGoals
      : ["General Fitness"]
    )
      .slice(0, 10)
      .map((g) => safeStr(g, 64)),
    location: safeStr(profile.location || "Global", 120),
    availableEquipment: (Array.isArray(profile.availableEquipment) &&
    profile.availableEquipment.length > 0
      ? profile.availableEquipment
      : ["Bodyweight"]
    )
      .slice(0, 15)
      .map((e) => safeStr(e, 64)),
    workoutDurationMins: clamp(profile.workoutDurationMins, 5, 480, 45),
    preferredWorkoutTime: safeStr(profile.preferredWorkoutTime || "17:30", 20),
    wakeTime: safeStr(profile.wakeTime || "07:00", 20),
    sleepTime: safeStr(profile.sleepTime || "23:00", 20),
    waterGoalMl: clamp(profile.waterGoalMl, 250, 15000, 2500),
    activityInfo: safeStr(profile.activityInfo || "Moderate daily activity", 300),
    ...(profile.culturalFoodPref !== undefined
      ? { culturalFoodPref: safeStr(profile.culturalFoodPref, 100) }
      : {}),
    ...(profile.avatarUrl ? { avatarUrl: safeStr(profile.avatarUrl, 500) } : {}),
    isGuest: Boolean(profile.isGuest),
    updatedAt: serverTimestamp(),
  };
}

function docToUserProfile(id: string, data: Record<string, any>): UserProfile {
  return {
    id,
    email: safeStr(data.email, 254),
    playerName: safeStr(data.playerName || "Warrior", 80),
    age: Number(data.age ?? 24),
    heightCm: Number(data.heightCm ?? 175),
    weightKg: Number(data.weightKg ?? 70),
    fitnessLevel: data.fitnessLevel || "Intermediate",
    fitnessGoals: Array.isArray(data.fitnessGoals) ? data.fitnessGoals : ["General Fitness"],
    location: safeStr(data.location || "Global", 120),
    availableEquipment: Array.isArray(data.availableEquipment)
      ? data.availableEquipment
      : ["Bodyweight"],
    workoutDurationMins: Number(data.workoutDurationMins ?? 45),
    preferredWorkoutTime: safeStr(data.preferredWorkoutTime || "17:30", 20),
    wakeTime: safeStr(data.wakeTime || "07:00", 20),
    sleepTime: safeStr(data.sleepTime || "23:00", 20),
    waterGoalMl: Number(data.waterGoalMl ?? 2500),
    activityInfo: safeStr(data.activityInfo || "Moderate daily activity", 300),
    culturalFoodPref: data.culturalFoodPref ? safeStr(data.culturalFoodPref, 100) : undefined,
    avatarUrl: data.avatarUrl ? safeStr(data.avatarUrl, 500) : undefined,
    isGuest: Boolean(data.isGuest),
    createdAt: toIsoString(data.createdAt),
    updatedAt: toIsoString(data.updatedAt),
  };
}

// Track active write promises so UI can await critical saves if desired
export async function syncProfileToFirestore(profile: UserProfile): Promise<void> {
  if (!canSyncToFirestore(profile.id)) return;
  const path = `users/${profile.id}`;
  const ref = doc(db, "users", profile.id);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, sanitizeProfileForUpdate(profile));
    } else {
      await setDoc(ref, sanitizeProfileForCreate(profile));
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path, false);
    throw err;
  }
}

export async function syncStatsToFirestore(stats: UserStats): Promise<void> {
  if (!canSyncToFirestore(stats.userId)) return;
  const path = `users/${stats.userId}/stats/main`;
  const ref = doc(db, "users", stats.userId, "stats", "main");
  const payload = {
    userId: safeId(stats.userId, 128),
    level: clamp(stats.level, 1, 1000, 1),
    rank: safeStr(stats.rank || "E", 32),
    xp: clamp(stats.xp, 0, 10000000, 0),
    xpForNextLevel: clamp(stats.xpForNextLevel, 1, 10000000, 100),
    streakDays: clamp(stats.streakDays, 0, 100000, 0),
    lastActiveDate: safeStr(stats.lastActiveDate || "", 20),
    totalWorkoutsCompleted: Math.max(0, Number(stats.totalWorkoutsCompleted) || 0),
    totalQuestsCompleted: Math.max(0, Number(stats.totalQuestsCompleted) || 0),
    totalWaterGoalDays: Math.max(0, Number(stats.totalWaterGoalDays) || 0),
    totalXpEarned: Math.max(0, Number(stats.totalXpEarned) || 0),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(ref, payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path, false);
  }
}

export async function syncDailyQuestToFirestore(quest: DailyQuest): Promise<void> {
  if (!canSyncToFirestore(quest.userId)) return;
  const path = `users/${quest.userId}/dailyQuests/${quest.date}`;
  const ref = doc(db, "users", quest.userId, "dailyQuests", quest.date);
  const payload = {
    id: safeId(quest.id, 160),
    userId: safeId(quest.userId, 128),
    date: safeStr(quest.date, 20),
    items: (quest.items || []).slice(0, 20),
    expiresAt: safeStr(quest.expiresAt, 64),
    expired: Boolean(quest.expired),
    totalXpAvailable: Math.max(0, Number(quest.totalXpAvailable) || 0),
    xpClaimed: Math.max(0, Number(quest.xpClaimed) || 0),
    allCompleted: Boolean(quest.allCompleted),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(ref, payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path, false);
  }
}

export async function syncRoutineItemsToFirestore(
  userId: string,
  items: RoutineItem[],
  previousItemIds: string[] = []
): Promise<void> {
  if (!canSyncToFirestore(userId)) return;
  const currentIds = new Set(items.map((i) => safeId(i.id)));

  // Delete removed routine items
  for (const prevId of previousItemIds) {
    const cleanPrev = safeId(prevId);
    if (!currentIds.has(cleanPrev)) {
      const delPath = `users/${userId}/routines/${cleanPrev}`;
      try {
        await deleteDoc(doc(db, "users", userId, "routines", cleanPrev));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, delPath, false);
      }
    }
  }

  // Upsert current routine items
  for (const item of items) {
    const cleanId = safeId(item.id);
    const path = `users/${userId}/routines/${cleanId}`;
    const payload = {
      id: cleanId,
      userId: safeId(userId),
      time: safeStr(item.time || "08:00 AM", 32),
      title: safeStr(item.title || "Routine Task", 120),
      category: safeStr(item.category || "Custom", 64),
      iconName: safeStr(item.iconName || "Clock", 64),
      ...(item.notes !== undefined ? { notes: safeStr(item.notes, 500) } : {}),
      enabled: Boolean(item.enabled),
      reminderEnabled: Boolean(item.reminderEnabled),
      reminderTime: safeStr(item.reminderTime || item.time || "08:00", 32),
      order: clamp(item.order, 0, 1000, 1),
      updatedAt: serverTimestamp(),
    };
    try {
      await setDoc(doc(db, "users", userId, "routines", cleanId), payload);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path, false);
    }
  }
}

export async function syncRoutineCompletionToFirestore(
  userId: string,
  dateStr: string,
  completedItemIds: string[]
): Promise<void> {
  if (!canSyncToFirestore(userId)) return;
  const path = `users/${userId}/routineCompletions/${dateStr}`;
  const docId = safeId(`rtn_comp_${userId}_${dateStr}`, 160);
  const payload = {
    id: docId,
    userId: safeId(userId),
    date: safeStr(dateStr, 20),
    completedItemIds: (completedItemIds || []).slice(0, 50).map((id) => safeStr(id, 128)),
    updatedAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, "users", userId, "routineCompletions", dateStr), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path, false);
  }
}

export async function syncWaterLogToFirestore(waterLog: WaterLog): Promise<void> {
  if (!canSyncToFirestore(waterLog.userId)) return;
  const path = `users/${waterLog.userId}/waterLogs/${waterLog.date}`;
  const payload = {
    id: safeId(waterLog.id || `water_${waterLog.userId}_${waterLog.date}`, 160),
    userId: safeId(waterLog.userId),
    date: safeStr(waterLog.date, 20),
    amountMl: clamp(waterLog.amountMl, 0, 50000, 0),
    targetMl: clamp(waterLog.targetMl, 250, 15000, 2500),
    logs: (waterLog.logs || []).slice(-100),
    updatedAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, "users", waterLog.userId, "waterLogs", waterLog.date), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path, false);
  }
}

export async function syncWorkoutSessionToFirestore(session: WorkoutSession): Promise<void> {
  if (!canSyncToFirestore(session.userId)) return;
  const cleanId = safeId(session.id);
  const path = `users/${session.userId}/workouts/${cleanId}`;
  const payload: Record<string, any> = {
    id: cleanId,
    userId: safeId(session.userId),
    exerciseId: safeId(session.exerciseId),
    exerciseName: safeStr(session.exerciseName, 120),
    category: safeStr(session.category, 64),
    completedAt: safeStr(session.completedAt, 64),
    setsCompleted: clamp(session.setsCompleted, 0, 200, 1),
    xpEarned: clamp(session.xpEarned, 0, 100000, 0),
    createdAt: serverTimestamp(),
  };
  if (session.startedAt !== undefined) payload.startedAt = safeStr(session.startedAt, 64);
  if (session.targetSets !== undefined) payload.targetSets = clamp(session.targetSets, 0, 200, 3);
  if (session.repsOrSecondsCompleted !== undefined)
    payload.repsOrSecondsCompleted = Math.max(0, Number(session.repsOrSecondsCompleted) || 0);
  if (session.totalRepsCompleted !== undefined)
    payload.totalRepsCompleted = Math.max(0, Number(session.totalRepsCompleted) || 0);
  if (session.totalDurationSeconds !== undefined)
    payload.totalDurationSeconds = Math.max(0, Number(session.totalDurationSeconds) || 0);
  if (session.durationMins !== undefined)
    payload.durationMins = clamp(session.durationMins, 0, 1440, 1);
  if (session.caloriesBurned !== undefined)
    payload.caloriesBurned = clamp(session.caloriesBurned, 0, 20000, 0);
  if (session.distanceKm !== undefined)
    payload.distanceKm = clamp(session.distanceKm, 0, 500, 0);

  try {
    await setDoc(doc(db, "users", session.userId, "workouts", cleanId), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path, false);
  }
}

export async function syncAchievementUnlockToFirestore(
  userId: string,
  achievementId: string,
  unlockedAt: string
): Promise<void> {
  if (!canSyncToFirestore(userId)) return;
  const cleanId = safeId(achievementId);
  const path = `users/${userId}/achievements/${cleanId}`;
  const payload = {
    id: cleanId,
    userId: safeId(userId),
    unlockedAt: safeStr(unlockedAt, 64),
    createdAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, "users", userId, "achievements", cleanId), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path, false);
  }
}

export async function syncNotificationToFirestore(notif: NotificationItem): Promise<void> {
  if (!canSyncToFirestore(notif.userId)) return;
  const cleanId = safeId(notif.id);
  const path = `users/${notif.userId}/notifications/${cleanId}`;
  const payload = {
    id: cleanId,
    userId: safeId(notif.userId),
    title: safeStr(notif.title, 120),
    message: safeStr(notif.message, 500),
    type: notif.type,
    read: Boolean(notif.read),
    createdAt: safeStr(notif.createdAt, 64),
    serverCreatedAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, "users", notif.userId, "notifications", cleanId), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path, false);
  }
}

export async function syncNotificationReadToFirestore(userId: string, notifId: string): Promise<void> {
  if (!canSyncToFirestore(userId)) return;
  const cleanId = safeId(notifId);
  const path = `users/${userId}/notifications/${cleanId}`;
  try {
    await updateDoc(doc(db, "users", userId, "notifications", cleanId), { read: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path, false);
  }
}

export async function syncWearableToFirestore(wearable: WearableConnection): Promise<void> {
  if (!canSyncToFirestore(wearable.userId)) return;
  const path = `users/${wearable.userId}/wearables/main`;
  const payload: Record<string, any> = {
    userId: safeId(wearable.userId),
    provider: safeStr(wearable.provider, 40),
    providerName: safeStr(wearable.providerName, 120),
    connected: Boolean(wearable.connected),
    stepsToday: clamp(wearable.stepsToday, 0, 500000, 0),
    caloriesBurnedToday: clamp(wearable.caloriesBurnedToday, 0, 50000, 0),
    activeMinutesToday: clamp(wearable.activeMinutesToday, 0, 1440, 0),
    distanceKmToday: clamp(wearable.distanceKmToday, 0, 500, 0),
    updatedAt: serverTimestamp(),
  };
  if (wearable.lastSyncedAt) payload.lastSyncedAt = safeStr(wearable.lastSyncedAt, 64);
  if (wearable.latestHeartRateBpm !== undefined) {
    payload.latestHeartRateBpm = clamp(wearable.latestHeartRateBpm, 0, 300, 0);
  }
  if (wearable.deviceModel) payload.deviceModel = safeStr(wearable.deviceModel, 120);

  try {
    await setDoc(doc(db, "users", wearable.userId, "wearables", "main"), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path, false);
  }
}

export async function syncXpLogToFirestore(xpLog: XPLogItem): Promise<void> {
  if (!canSyncToFirestore(xpLog.userId)) return;
  const cleanId = safeId(xpLog.id);
  const path = `users/${xpLog.userId}/xpLogs/${cleanId}`;
  const payload = {
    id: cleanId,
    userId: safeId(xpLog.userId),
    amount: clamp(xpLog.amount, 0, 100000, 0),
    sourceTitle: safeStr(xpLog.sourceTitle, 200),
    dateStr: safeStr(xpLog.dateStr, 20),
    createdAt: safeStr(xpLog.createdAt, 64),
    serverCreatedAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, "users", xpLog.userId, "xpLogs", cleanId), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path, false);
  }
}

export async function submitFeedbackToFirestore(feedback: FeedbackItem): Promise<void> {
  if (!canSyncToFirestore(feedback.userId)) {
    return;
  }
  const cleanId = safeId(feedback.id);
  const path = `feedback/${cleanId}`;
  const payload = {
    id: cleanId,
    userId: safeId(feedback.userId),
    playerName: safeStr(feedback.playerName || "Athlete", 80),
    userEmail: safeStr(feedback.userEmail || "athlete@xeron.fit", 254),
    rating: clamp(feedback.rating, 1, 5, 5),
    category: safeStr(feedback.category, 120),
    message: safeStr(feedback.message, 2000),
    createdAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, "feedback", cleanId), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path, false);
    throw err;
  }
}

// Active Firestore listener management
let activeUnsubscribers: Unsubscribe[] = [];

export function unsubscribeFirestoreListeners(): void {
  activeUnsubscribers.forEach((unsub) => {
    try {
      unsub();
    } catch {
      // Ignore cleanup errors
    }
  });
  activeUnsubscribers = [];
}

/**
 * Hydrates all user state from Cloud Firestore into local cache and attaches real-time listeners.
 * Ensures the parent `/users/{uid}` document exists BEFORE reading/writing subcollections.
 */
export async function hydrateAndSubscribeUserFromFirestore(
  userId: string,
  seedProfile: UserProfile,
  onRemoteUpdate: () => void
): Promise<{ profile: UserProfile; stats: UserStats | null }> {
  unsubscribeFirestoreListeners();

  if (!canSyncToFirestore(userId)) {
    return { profile: seedProfile, stats: null };
  }

  const userDocRef = doc(db, "users", userId);
  let activeProfile = seedProfile;

  // 1. Fetch or initialize user profile document FIRST (Master Gate parent)
  try {
    const snap = await getDoc(userDocRef);
    if (snap.exists()) {
      activeProfile = docToUserProfile(userId, snap.data());
    } else {
      try {
        await setDoc(userDocRef, sanitizeProfileForCreate(seedProfile));
        activeProfile = seedProfile;
      } catch (createErr) {
        handleFirestoreError(createErr, OperationType.CREATE, `users/${userId}`, false);
      }
    }
    const profiles = readCache<Record<string, UserProfile>>(STORAGE_KEYS.PROFILES, {});
    profiles[userId] = activeProfile;
    writeCache(STORAGE_KEYS.PROFILES, profiles);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `users/${userId}`, false);
  }

  // 2. Fetch Stats
  let activeStats: UserStats | null = null;
  try {
    const statsSnap = await getDoc(doc(db, "users", userId, "stats", "main"));
    if (statsSnap.exists()) {
      const d = statsSnap.data();
      activeStats = {
        userId,
        level: Number(d.level ?? 1),
        rank: d.rank || "E",
        xp: Number(d.xp ?? 0),
        xpForNextLevel: Number(d.xpForNextLevel ?? 100),
        streakDays: Number(d.streakDays ?? 0),
        lastActiveDate: d.lastActiveDate || "",
        totalWorkoutsCompleted: Number(d.totalWorkoutsCompleted ?? 0),
        totalQuestsCompleted: Number(d.totalQuestsCompleted ?? 0),
        totalWaterGoalDays: Number(d.totalWaterGoalDays ?? 0),
        totalXpEarned: Number(d.totalXpEarned ?? 0),
      };
      const statsMap = readCache<Record<string, UserStats>>(STORAGE_KEYS.STATS, {});
      statsMap[userId] = activeStats;
      writeCache(STORAGE_KEYS.STATS, statsMap);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `users/${userId}/stats/main`, false);
  }

  // 3. Fetch Daily Quests
  try {
    const qSnap = await getDocs(collection(db, "users", userId, "dailyQuests"));
    if (!qSnap.empty) {
      const questsMap = readCache<Record<string, Record<string, DailyQuest>>>(STORAGE_KEYS.DAILY_QUESTS, {});
      const userQuests: Record<string, DailyQuest> = {};
      qSnap.forEach((docSnap) => {
        const d = docSnap.data();
        userQuests[docSnap.id] = {
          id: d.id,
          userId,
          date: d.date,
          items: Array.isArray(d.items) ? d.items : [],
          expiresAt: d.expiresAt,
          expired: Boolean(d.expired),
          totalXpAvailable: Number(d.totalXpAvailable ?? 0),
          xpClaimed: Number(d.xpClaimed ?? 0),
          allCompleted: Boolean(d.allCompleted),
        };
      });
      questsMap[userId] = userQuests;
      writeCache(STORAGE_KEYS.DAILY_QUESTS, questsMap);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `users/${userId}/dailyQuests`, false);
  }

  // 4. Fetch Routines
  try {
    const rSnap = await getDocs(collection(db, "users", userId, "routines"));
    if (!rSnap.empty) {
      const routinesMap = readCache<Record<string, RoutineItem[]>>(STORAGE_KEYS.ROUTINES, {});
      const list: RoutineItem[] = [];
      rSnap.forEach((docSnap) => {
        const d = docSnap.data();
        list.push({
          id: d.id,
          userId,
          time: d.time,
          title: d.title,
          category: d.category,
          iconName: d.iconName || "Clock",
          notes: d.notes || "",
          enabled: Boolean(d.enabled),
          reminderEnabled: Boolean(d.reminderEnabled),
          reminderTime: d.reminderTime || d.time,
          order: Number(d.order ?? 1),
        });
      });
      routinesMap[userId] = list;
      writeCache(STORAGE_KEYS.ROUTINES, routinesMap);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `users/${userId}/routines`, false);
  }

  // 5. Fetch Routine Completions
  try {
    const rcSnap = await getDocs(collection(db, "users", userId, "routineCompletions"));
    if (!rcSnap.empty) {
      const compMap = readCache<Record<string, Record<string, string[]>>>(STORAGE_KEYS.ROUTINE_COMPLETIONS, {});
      const userComps: Record<string, string[]> = {};
      rcSnap.forEach((docSnap) => {
        const d = docSnap.data();
        userComps[docSnap.id] = Array.isArray(d.completedItemIds) ? d.completedItemIds : [];
      });
      compMap[userId] = userComps;
      writeCache(STORAGE_KEYS.ROUTINE_COMPLETIONS, compMap);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `users/${userId}/routineCompletions`, false);
  }

  // 6. Fetch Water Logs
  try {
    const wSnap = await getDocs(collection(db, "users", userId, "waterLogs"));
    if (!wSnap.empty) {
      const waterMap = readCache<Record<string, Record<string, WaterLog>>>(STORAGE_KEYS.WATER_LOGS, {});
      const userWater: Record<string, WaterLog> = {};
      wSnap.forEach((docSnap) => {
        const d = docSnap.data();
        userWater[docSnap.id] = {
          id: d.id,
          userId,
          date: d.date,
          amountMl: Number(d.amountMl ?? 0),
          targetMl: Number(d.targetMl ?? 2500),
          logs: Array.isArray(d.logs) ? d.logs : [],
        };
      });
      waterMap[userId] = userWater;
      writeCache(STORAGE_KEYS.WATER_LOGS, waterMap);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `users/${userId}/waterLogs`, false);
  }

  // 7. Fetch Workouts
  try {
    const woQuery = query(
      collection(db, "users", userId, "workouts"),
      orderBy("createdAt", "desc"),
      limit(200)
    );
    const woSnap = await getDocs(woQuery);
    if (!woSnap.empty) {
      const workoutsMap = readCache<Record<string, WorkoutSession[]>>(STORAGE_KEYS.WORKOUTS, {});
      const list: WorkoutSession[] = [];
      woSnap.forEach((docSnap) => {
        const d = docSnap.data();
        list.push({
          id: d.id,
          userId,
          exerciseId: d.exerciseId,
          exerciseName: d.exerciseName,
          category: d.category,
          startedAt: d.startedAt,
          completedAt: d.completedAt,
          setsCompleted: Number(d.setsCompleted ?? 1),
          targetSets: d.targetSets,
          repsOrSecondsCompleted: d.repsOrSecondsCompleted,
          totalRepsCompleted: d.totalRepsCompleted,
          totalDurationSeconds: d.totalDurationSeconds,
          durationMins: d.durationMins,
          caloriesBurned: d.caloriesBurned,
          distanceKm: d.distanceKm,
          xpEarned: Number(d.xpEarned ?? 0),
        });
      });
      workoutsMap[userId] = list;
      writeCache(STORAGE_KEYS.WORKOUTS, workoutsMap);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `users/${userId}/workouts`, false);
  }

  // 8. Fetch Unlocked Achievements
  try {
    const achSnap = await getDocs(collection(db, "users", userId, "achievements"));
    if (!achSnap.empty) {
      const unlockedMap = new Map<string, string>();
      achSnap.forEach((docSnap) => {
        const d = docSnap.data();
        unlockedMap.set(docSnap.id, d.unlockedAt || new Date().toISOString());
      });
      const achMap = readCache<Record<string, Achievement[]>>(STORAGE_KEYS.ACHIEVEMENTS, {});
      const merged = MASTER_ACHIEVEMENTS_CATALOG.map((base) => {
        const unlockedAt = unlockedMap.get(base.id);
        return unlockedAt
          ? { ...base, unlocked: true, unlockedAt, progress: base.maxProgress }
          : { ...base };
      });
      achMap[userId] = merged;
      writeCache(STORAGE_KEYS.ACHIEVEMENTS, achMap);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `users/${userId}/achievements`, false);
  }

  // 9. Fetch Notifications
  try {
    const nQuery = query(
      collection(db, "users", userId, "notifications"),
      orderBy("serverCreatedAt", "desc"),
      limit(50)
    );
    const nSnap = await getDocs(nQuery);
    if (!nSnap.empty) {
      const notifMap = readCache<Record<string, NotificationItem[]>>(STORAGE_KEYS.NOTIFICATIONS, {});
      const list: NotificationItem[] = [];
      nSnap.forEach((docSnap) => {
        const d = docSnap.data();
        list.push({
          id: d.id,
          userId,
          title: d.title,
          message: d.message,
          type: d.type,
          read: Boolean(d.read),
          createdAt: d.createdAt,
        });
      });
      notifMap[userId] = list;
      writeCache(STORAGE_KEYS.NOTIFICATIONS, notifMap);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `users/${userId}/notifications`, false);
  }

  // 10. Fetch Wearable
  try {
    const wearSnap = await getDoc(doc(db, "users", userId, "wearables", "main"));
    if (wearSnap.exists()) {
      const d = wearSnap.data();
      const wearMap = readCache<Record<string, WearableConnection>>(STORAGE_KEYS.WEARABLES, {});
      wearMap[userId] = {
        userId,
        provider: d.provider,
        providerName: d.providerName,
        connected: Boolean(d.connected),
        lastSyncedAt: d.lastSyncedAt,
        stepsToday: Number(d.stepsToday ?? 0),
        caloriesBurnedToday: Number(d.caloriesBurnedToday ?? 0),
        activeMinutesToday: Number(d.activeMinutesToday ?? 0),
        distanceKmToday: Number(d.distanceKmToday ?? 0),
        latestHeartRateBpm: d.latestHeartRateBpm,
        deviceModel: d.deviceModel,
      };
      writeCache(STORAGE_KEYS.WEARABLES, wearMap);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `users/${userId}/wearables/main`, false);
  }

  // 11. Fetch XP Logs
  try {
    const xpQuery = query(
      collection(db, "users", userId, "xpLogs"),
      orderBy("serverCreatedAt", "desc"),
      limit(200)
    );
    const xpSnap = await getDocs(xpQuery);
    if (!xpSnap.empty) {
      const xpMap = readCache<Record<string, XPLogItem[]>>(STORAGE_KEYS.XP_LOGS, {});
      const list: XPLogItem[] = [];
      xpSnap.forEach((docSnap) => {
        const d = docSnap.data();
        list.push({
          id: d.id,
          userId,
          amount: Number(d.amount ?? 0),
          sourceTitle: d.sourceTitle,
          dateStr: d.dateStr,
          createdAt: d.createdAt,
        });
      });
      xpMap[userId] = list;
      writeCache(STORAGE_KEYS.XP_LOGS, xpMap);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `users/${userId}/xpLogs`, false);
  }

  // 12. Real-time listeners for live cross-device/tab synchronization
  const profileUnsub = onSnapshot(
    userDocRef,
    (snap) => {
      if (snap.exists() && !snap.metadata.hasPendingWrites) {
        const updated = docToUserProfile(userId, snap.data());
        const profiles = readCache<Record<string, UserProfile>>(STORAGE_KEYS.PROFILES, {});
        profiles[userId] = updated;
        writeCache(STORAGE_KEYS.PROFILES, profiles);
        onRemoteUpdate();
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, `users/${userId}`, false);
    }
  );

  const statsUnsub = onSnapshot(
    doc(db, "users", userId, "stats", "main"),
    (snap) => {
      if (snap.exists() && !snap.metadata.hasPendingWrites) {
        const d = snap.data();
        const statsMap = readCache<Record<string, UserStats>>(STORAGE_KEYS.STATS, {});
        statsMap[userId] = {
          userId,
          level: Number(d.level ?? 1),
          rank: d.rank || "E",
          xp: Number(d.xp ?? 0),
          xpForNextLevel: Number(d.xpForNextLevel ?? 100),
          streakDays: Number(d.streakDays ?? 0),
          lastActiveDate: d.lastActiveDate || "",
          totalWorkoutsCompleted: Number(d.totalWorkoutsCompleted ?? 0),
          totalQuestsCompleted: Number(d.totalQuestsCompleted ?? 0),
          totalWaterGoalDays: Number(d.totalWaterGoalDays ?? 0),
          totalXpEarned: Number(d.totalXpEarned ?? 0),
        };
        writeCache(STORAGE_KEYS.STATS, statsMap);
        onRemoteUpdate();
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, `users/${userId}/stats/main`, false);
    }
  );

  activeUnsubscribers.push(profileUnsub, statsUnsub);

  return { profile: activeProfile, stats: activeStats };
}

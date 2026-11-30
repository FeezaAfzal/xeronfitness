export type Rank = 'E' | 'D' | 'C' | 'B' | 'A' | 'S' | 'S-RANK' | 'XERON TITAN' | 'SS' | 'ASCENDED';

export interface UserProfile {
  id: string;
  email: string;
  playerName: string;
  age: number;
  heightCm: number;
  weightKg: number;
  fitnessLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Elite' | 'Athlete';
  fitnessGoals: string[];
  location: string;
  availableEquipment: string[];
  workoutDurationMins: number;
  preferredWorkoutTime: string;
  wakeTime: string;
  sleepTime: string;
  waterGoalMl: number;
  activityInfo: string;
  culturalFoodPref?: string;
  avatarUrl?: string;
  isGuest?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserStats {
  userId: string;
  level: number;
  rank: Rank;
  xp: number;
  xpForNextLevel: number;
  streakDays: number;
  lastActiveDate: string;
  totalWorkoutsCompleted: number;
  totalQuestsCompleted: number;
  totalWaterGoalDays: number;
  totalXpEarned: number;
}

export interface QuestItem {
  id: string;
  name: string;
  target: number;
  unit: string;
  xpReward: number;
  instructions: string;
  completed: boolean;
  category: 'workout' | 'hydration' | 'routine' | 'discipline' | 'cardio' | 'walking' | 'running';
}

export interface DailyQuest {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  items: QuestItem[];
  expiresAt: string; // ISO string for local midnight
  expired: boolean;
  totalXpAvailable: number;
  xpClaimed: number;
  allCompleted: boolean;
}

export type ExerciseCategory = 
  | 'Full Body' 
  | 'Chest' 
  | 'Back' 
  | 'Shoulders' 
  | 'Arms' 
  | 'Legs' 
  | 'Core' 
  | 'Cardio' 
  | 'Mobility' 
  | 'Stretching'
  | 'Mobility/Stretching';

export interface ExerciseVisualStep {
  stepNumber: number;
  title: string;
  description: string;
  diagramSvgType: 'pushup_start' | 'pushup_end' | 'squat_prep' | 'squat_depth' | 'plank_form' | 'lunge_stride' | 'bicep_flex' | 'stretching_pose' | 'generic';
}

export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Master';
  targetSets: number;
  targetRepsOrDuration: string;
  isDuration: boolean;
  targetValue: number; // reps count or seconds duration
  restPeriodSeconds: number;
  equipmentRequired: string;
  instructions: string[];
  startingPosition: string;
  bodyAlignment: string;
  keyCues: string[];
  visualSteps: ExerciseVisualStep[];
  primaryMuscles: string[];
  xpReward: number;
  imageUrl?: string;
  defaultSets?: number;
  defaultReps?: number;
  unit?: string;
}

export interface WorkoutSession {
  id: string;
  userId: string;
  exerciseId: string;
  exerciseName: string;
  category: ExerciseCategory;
  startedAt?: string;
  completedAt: string;
  setsCompleted: number;
  targetSets?: number;
  repsOrSecondsCompleted?: number;
  totalRepsCompleted?: number;
  totalDurationSeconds?: number;
  durationMins?: number;
  caloriesBurned?: number;
  distanceKm?: number;
  xpEarned: number;
}

export type RoutineCategory = 
  | 'Wake Up'
  | 'Breakfast'
  | 'Water'
  | 'Workout'
  | 'Lunch'
  | 'Dinner'
  | 'Stretching'
  | 'Sleep'
  | 'Study'
  | 'Work'
  | 'Custom';

export interface RoutineItem {
  id: string;
  userId: string;
  time: string; // e.g., "07:00 AM" or "17:30"
  title: string;
  category: RoutineCategory;
  iconName: string;
  notes?: string;
  enabled: boolean;
  reminderEnabled: boolean;
  reminderTime: string; // e.g., "07:00"
  order: number;
}

export interface RoutineCompletion {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  completedItemIds: string[];
}

export interface WaterLog {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  amountMl: number;
  targetMl: number;
  logs: { time: string; amountMl: number }[];
}

export type AchievementCategory = 
  | 'LEVEL ACHIEVEMENTS'
  | 'RANK ACHIEVEMENTS'
  | 'WORKOUT ACHIEVEMENTS'
  | 'QUEST ACHIEVEMENTS'
  | 'STREAK ACHIEVEMENTS'
  | 'HYDRATION ACHIEVEMENTS'
  | 'ROUTINE ACHIEVEMENTS'
  | 'EXERCISE ACHIEVEMENTS'
  | 'PROGRESSION ACHIEVEMENTS';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: AchievementCategory;
  iconName: string;
  badgeStyle: 'bronze' | 'silver' | 'gold' | 'crimson' | 'ascended' | 'mythic';
  reqType: 'level' | 'rank' | 'workout_count' | 'quest_count' | 'streak_days' | 'water_days' | 'routine_days' | 'exercise_count' | 'total_xp' | 'total_reps' | 'water_ml';
  reqValue: number | string;
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  unlockedAt?: string;
  xpReward?: number;
  isMythic?: boolean;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'xp' | 'level' | 'rank' | 'quest' | 'streak' | 'achievement' | 'workout' | 'routine' | 'water';
  read: boolean;
  createdAt: string;
}

export type WearableProvider = 'health_connect' | 'google_fit' | 'apple_health' | 'wear_os' | 'custom_band';

export interface WearableConnection {
  userId: string;
  provider: WearableProvider;
  providerName: string;
  connected: boolean;
  lastSyncedAt?: string;
  stepsToday: number;
  caloriesBurnedToday: number;
  activeMinutesToday: number;
  distanceKmToday: number;
  latestHeartRateBpm?: number;
  deviceModel?: string;
}

export interface FeedbackItem {
  id: string;
  userId: string;
  playerName: string;
  userEmail: string;
  rating: number;
  category: string;
  message: string;
  createdAt: string;
}

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

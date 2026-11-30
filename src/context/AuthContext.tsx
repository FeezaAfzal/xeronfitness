import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { UserProfile, UserStats } from "../types";
import {
  getCurrentSessionUserId,
  setCurrentSessionUserId,
  getUserProfile,
  saveUserProfile,
  getUserStats,
  saveUserStats,
} from "../lib/storage";
import {
  hydrateAndSubscribeUserFromFirestore,
  syncStatsToFirestore,
  unsubscribeFirestoreListeners,
} from "../lib/firestoreSync";
import { auth, googleProvider } from "../lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInAnonymously,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut,
  updateProfile as updateFirebaseProfile,
  onAuthStateChanged,
  User as FirebaseUser,
} from "firebase/auth";

function getActionCodeSettings() {
  let targetUrl = "https://xeronfitness.vercel.app";
  if (typeof window !== "undefined" && window.location?.origin) {
    targetUrl = window.location.origin;
  }
  return {
    url: targetUrl,
    handleCodeInApp: true,
  };
}

async function dispatchVerificationEmail(fbUser: FirebaseUser): Promise<void> {
  try {
    await sendEmailVerification(fbUser, getActionCodeSettings());
  } catch (err: any) {
    const code = err?.code || "";
    if (code === "auth/unauthorized-continue-uri" || code === "auth/invalid-continue-uri") {
      await sendEmailVerification(fbUser);
    } else {
      throw err;
    }
  }
}

function getFirebaseErrorMessage(error: any): string {
  const code = error?.code || "";
  switch (code) {
    case "auth/email-already-in-use":
      return "An account with this email address already exists. Please sign in instead.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/weak-password":
      return "Password must be at least 6 characters long.";
    case "auth/user-not-found":
      return "No account found with this email address.";
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Invalid email or password. Please verify your credentials.";
    case "auth/too-many-requests":
      return "Too many failed attempts. Access blocked temporarily. Please try again later.";
    case "auth/network-request-failed":
      return "Network error. Please check your internet connection and try again.";
    case "auth/popup-closed-by-user":
      return "Google sign-in popup was closed before completion.";
    case "auth/popup-blocked":
      return "Popup was blocked by your browser. Please allow popups for this site and try again.";
    case "auth/operation-not-allowed":
    case "auth/admin-restricted-operation":
      return "This sign-in method is not enabled yet in Firebase Console (Authentication → Sign-in method).";
    default:
      return error?.message || "An unexpected error occurred. Please try again.";
  }
}

function buildSeedProfile(fbUser: FirebaseUser, fallbackName?: string): UserProfile {
  const nowIso = new Date().toISOString();
  const cached = getUserProfile(fbUser.uid);
  if (cached) {
    return {
      ...cached,
      id: fbUser.uid,
      email: fbUser.isAnonymous ? "guest@xeron.fit" : fbUser.email || cached.email || "",
      playerName: fbUser.isAnonymous
        ? cached.playerName || "Initiate Guest"
        : fallbackName || fbUser.displayName || cached.playerName || fbUser.email?.split("@")[0] || "Warrior",
      avatarUrl: fbUser.photoURL || cached.avatarUrl,
      isGuest: fbUser.isAnonymous,
    };
  }

  return {
    id: fbUser.uid,
    email: fbUser.isAnonymous ? "guest@xeron.fit" : fbUser.email || "",
    playerName: fbUser.isAnonymous
      ? "Initiate Guest"
      : fallbackName || fbUser.displayName || fbUser.email?.split("@")[0] || "Warrior",
    age: 24,
    heightCm: 175,
    weightKg: 70,
    fitnessLevel: "Intermediate",
    fitnessGoals: ["Build Muscle", "Improve Stamina"],
    location: "Global",
    availableEquipment: ["Bodyweight", "Dumbbells"],
    workoutDurationMins: 45,
    preferredWorkoutTime: "17:30",
    wakeTime: "07:00",
    sleepTime: "23:00",
    waterGoalMl: 2500,
    activityInfo: "Moderate daily activity",
    culturalFoodPref: "High Protein",
    ...(fbUser.photoURL ? { avatarUrl: fbUser.photoURL } : {}),
    createdAt: nowIso,
    updatedAt: nowIso,
    isGuest: fbUser.isAnonymous,
  };
}

interface AuthContextType {
  user: UserProfile | null;
  stats: UserStats | null;
  isLoading: boolean;
  isSubmittingAuth: boolean;
  authLoadingMessage: string;
  syncVersion: number;
  signup: (
    email: string,
    password: string,
    playerName: string
  ) => Promise<{ success: boolean; error?: string; message?: string; email?: string }>;
  signin: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string; isUnverified?: boolean; email?: string }>;
  signInWithGoogle: () => Promise<{ success: boolean; error?: string; isNewUser?: boolean }>;
  continueAsGuest: () => Promise<{ success: boolean; error?: string }>;
  signout: () => Promise<void>;
  updateProfile: (updated: Partial<UserProfile>) => Promise<{ success: boolean; error?: string }>;
  refreshUserData: () => void;
  sendResetPasswordEmail: (
    email: string
  ) => Promise<{ success: boolean; error?: string; message?: string }>;
  resendVerificationLink: (
    email?: string,
    password?: string
  ) => Promise<{ success: boolean; error?: string; message?: string }>;
  checkEmailVerifiedStatus: (
    email?: string,
    password?: string
  ) => Promise<{ success: boolean; verified: boolean; message?: string; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmittingAuth, setIsSubmittingAuth] = useState(false);
  const [authLoadingMessage, setAuthLoadingMessage] = useState("");
  const [syncVersion, setSyncVersion] = useState(0);

  const refreshUserData = useCallback(() => {
    const currentUserId = getCurrentSessionUserId();
    if (currentUserId) {
      const loadedProfile = getUserProfile(currentUserId);
      const loadedStats = getUserStats(currentUserId);
      setUser(loadedProfile);
      setStats(loadedStats);
      setSyncVersion((v) => v + 1);
    } else {
      setUser(null);
      setStats(null);
    }
  }, []);

  const activatingRef = React.useRef<{ uid: string; promise: Promise<boolean> } | null>(null);

  const activateAuthenticatedUser = useCallback(
    async (fbUser: FirebaseUser, fallbackName?: string): Promise<boolean> => {
      if (activatingRef.current && activatingRef.current.uid === fbUser.uid) {
        return activatingRef.current.promise;
      }
      const runPromise = (async () => {
        setCurrentSessionUserId(fbUser.uid);
        const seedProfile = buildSeedProfile(fbUser, fallbackName);
        const { profile, stats: remoteStats } = await hydrateAndSubscribeUserFromFirestore(
          fbUser.uid,
          seedProfile,
          () => {
            const latestProfile = getUserProfile(fbUser.uid);
            const latestStats = getUserStats(fbUser.uid);
            setUser(latestProfile);
            setStats(latestStats);
            setSyncVersion((v) => v + 1);
          }
        );
        const loadedStats = remoteStats || getUserStats(fbUser.uid);
        if (!remoteStats) {
          void syncStatsToFirestore(loadedStats);
        }
        setUser(profile);
        setStats(loadedStats);
        setSyncVersion((v) => v + 1);
        return Boolean(!remoteStats);
      })();
      activatingRef.current = { uid: fbUser.uid, promise: runPromise };
      try {
        return await runPromise;
      } finally {
        if (activatingRef.current?.promise === runPromise) {
          activatingRef.current = null;
        }
      }
    },
    []
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        try {
          await fbUser.reload();
        } catch {
          // Ignore network reloads if offline
        }
        if (fbUser.isAnonymous || fbUser.emailVerified) {
          await activateAuthenticatedUser(fbUser);
        } else {
          // Unverified email/password user session should not auto-login
          unsubscribeFirestoreListeners();
          setCurrentSessionUserId(null);
          setUser(null);
          setStats(null);
        }
      } else {
        unsubscribeFirestoreListeners();
        setCurrentSessionUserId(null);
        setUser(null);
        setStats(null);
      }
      setIsLoading(false);
    });

    return () => {
      unsubscribe();
      unsubscribeFirestoreListeners();
    };
  }, [activateAuthenticatedUser]);

  const signInWithGoogle = async (): Promise<{
    success: boolean;
    error?: string;
    isNewUser?: boolean;
  }> => {
    setIsSubmittingAuth(true);
    setAuthLoadingMessage("AUTHENTICATING GOOGLE MATRIX...");
    const guestStatsSnapshot = user?.isGuest && stats ? { ...stats } : null;
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const fbUser = result.user;
      if (guestStatsSnapshot && guestStatsSnapshot.userId !== fbUser.uid) {
        saveUserStats({ ...guestStatsSnapshot, userId: fbUser.uid });
      }
      const isNewUser = await activateAuthenticatedUser(fbUser);
      setIsSubmittingAuth(false);
      setAuthLoadingMessage("");
      return { success: true, isNewUser };
    } catch (e: any) {
      setIsSubmittingAuth(false);
      setAuthLoadingMessage("");
      return { success: false, error: getFirebaseErrorMessage(e) };
    }
  };

  const continueAsGuest = async (): Promise<{ success: boolean; error?: string }> => {
    setIsSubmittingAuth(true);
    setAuthLoadingMessage("INITIALIZING GUEST SESSION...");

    try {
      let fbUser = auth.currentUser;
      if (!fbUser || !fbUser.isAnonymous) {
        const userCredential = await signInAnonymously(auth);
        fbUser = userCredential.user;
      }

      if (fbUser) {
        await activateAuthenticatedUser(fbUser, "Initiate Guest");
      }

      setIsSubmittingAuth(false);
      setAuthLoadingMessage("");
      return { success: true };
    } catch (e: any) {
      setIsSubmittingAuth(false);
      setAuthLoadingMessage("");
      return { success: false, error: getFirebaseErrorMessage(e) };
    }
  };

  const signup = async (
    email: string,
    password: string,
    playerName: string
  ): Promise<{ success: boolean; error?: string; message?: string; email?: string }> => {
    if (!email || !password || !playerName) {
      return { success: false, error: "Please fill in all required fields." };
    }

    if (password.length < 6) {
      return { success: false, error: "Password must be at least 6 characters long." };
    }

    setIsSubmittingAuth(true);
    setAuthLoadingMessage("INITIALIZING FIREBASE ATHLETE ACCOUNT...");

    try {
      const emailLower = email.trim().toLowerCase();
      const userCredential = await createUserWithEmailAndPassword(auth, emailLower, password);
      const fbUser = userCredential.user;

      if (fbUser) {
        await updateFirebaseProfile(fbUser, { displayName: playerName.trim() });

        await dispatchVerificationEmail(fbUser);

        // Cache initial profile locally until email verification completes and Firestore rules permit write
        const nowIso = new Date().toISOString();
        const guestBase = user?.isGuest ? user : null;
        const newProfile: UserProfile = {
          id: fbUser.uid,
          email: emailLower,
          playerName: playerName.trim(),
          age: guestBase?.age ?? 24,
          heightCm: guestBase?.heightCm ?? 175,
          weightKg: guestBase?.weightKg ?? 70,
          fitnessLevel: guestBase?.fitnessLevel ?? "Intermediate",
          fitnessGoals: guestBase?.fitnessGoals ?? ["Build Muscle", "Improve Stamina"],
          location: guestBase?.location && guestBase.location !== "Global Matrix" ? guestBase.location : "Global",
          availableEquipment: guestBase?.availableEquipment ?? ["Bodyweight", "Dumbbells"],
          workoutDurationMins: guestBase?.workoutDurationMins ?? 45,
          preferredWorkoutTime: guestBase?.preferredWorkoutTime ?? "17:30",
          wakeTime: guestBase?.wakeTime ?? "07:00",
          sleepTime: guestBase?.sleepTime ?? "23:00",
          waterGoalMl: guestBase?.waterGoalMl ?? 2500,
          activityInfo: guestBase?.activityInfo && guestBase.activityInfo !== "Guest Explorer" ? guestBase.activityInfo : "Moderate daily activity",
          culturalFoodPref: guestBase?.culturalFoodPref ?? "High Protein",
          createdAt: nowIso,
          updatedAt: nowIso,
          isGuest: false,
        };

        await saveUserProfile(newProfile).catch(() => {});

        // Transfer guest stats locally if upgrading from guest mode
        if (stats) {
          saveUserStats({
            ...stats,
            userId: fbUser.uid,
          });
        }
      }

      setIsSubmittingAuth(false);
      setAuthLoadingMessage("");
      return {
        success: true,
        email: emailLower,
        message:
          "A verification link has been dispatched to your email address! Please check your inbox and Spam/Junk folder.",
      };
    } catch (e: any) {
      setIsSubmittingAuth(false);
      setAuthLoadingMessage("");
      return { success: false, error: getFirebaseErrorMessage(e) };
    }
  };

  const signin = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string; isUnverified?: boolean; email?: string }> => {
    if (!email || !password) {
      return { success: false, error: "Please enter your email and password." };
    }

    setIsSubmittingAuth(true);
    setAuthLoadingMessage("AUTHENTICATING FIREBASE CREDENTIALS...");

    try {
      const emailLower = email.trim().toLowerCase();
      const userCredential = await signInWithEmailAndPassword(auth, emailLower, password);
      const fbUser = userCredential.user;

      try {
        await fbUser.reload();
      } catch {
        // Continue if network reload fails
      }

      if (!fbUser.emailVerified) {
        setIsSubmittingAuth(false);
        setAuthLoadingMessage("");
        return {
          success: false,
          isUnverified: true,
          email: fbUser.email || emailLower,
          error:
            "Your email address is not verified yet. Please check your inbox (and Spam/Junk folder) or click resend.",
        };
      }

      await activateAuthenticatedUser(fbUser);

      setIsSubmittingAuth(false);
      setAuthLoadingMessage("");
      return { success: true };
    } catch (e: any) {
      setIsSubmittingAuth(false);
      setAuthLoadingMessage("");
      return { success: false, error: getFirebaseErrorMessage(e) };
    }
  };

  const signout = async () => {
    unsubscribeFirestoreListeners();
    try {
      await signOut(auth);
    } catch {
      // Ignore errors on signout
    }
    setCurrentSessionUserId(null);
    setUser(null);
    setStats(null);
  };

  const sendResetPasswordEmail = async (
    email: string
  ): Promise<{ success: boolean; error?: string; message?: string }> => {
    if (!email || !email.includes("@")) {
      return { success: false, error: "Please enter a valid email address." };
    }

    try {
      await sendPasswordResetEmail(auth, email.trim().toLowerCase());
      return {
        success: true,
        message:
          "A password reset link has been sent to your email address! Please check your inbox (and spam folder) and follow the instructions.",
      };
    } catch (e: any) {
      return { success: false, error: getFirebaseErrorMessage(e) };
    }
  };

  const resendVerificationLink = async (
    email?: string,
    password?: string
  ): Promise<{ success: boolean; error?: string; message?: string }> => {
    setIsSubmittingAuth(true);
    setAuthLoadingMessage("DISPATCHING VERIFICATION EMAIL...");

    try {
      const fbUser = auth.currentUser;

      if (fbUser && (!email || fbUser.email?.toLowerCase() === email.trim().toLowerCase())) {
        await dispatchVerificationEmail(fbUser);
        setIsSubmittingAuth(false);
        setAuthLoadingMessage("");
        return {
          success: true,
          message: "VERIFICATION EMAIL SENT. Please check your inbox and Spam/Junk folder.",
        };
      }

      if (email && password) {
        const cred = await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
        if (cred.user) {
          await dispatchVerificationEmail(cred.user);
        }
        setIsSubmittingAuth(false);
        setAuthLoadingMessage("");
        return {
          success: true,
          message: "VERIFICATION EMAIL SENT. Please check your inbox and Spam/Junk folder.",
        };
      }

      if (fbUser) {
        await dispatchVerificationEmail(fbUser);
        setIsSubmittingAuth(false);
        setAuthLoadingMessage("");
        return {
          success: true,
          message: "VERIFICATION EMAIL SENT. Please check your inbox and Spam/Junk folder.",
        };
      }

      setIsSubmittingAuth(false);
      setAuthLoadingMessage("");
      return {
        success: false,
        error: "Unable to find active user session. Please sign in to request a new link.",
      };
    } catch (e: any) {
      setIsSubmittingAuth(false);
      setAuthLoadingMessage("");
      return { success: false, error: getFirebaseErrorMessage(e) };
    }
  };

  const checkEmailVerifiedStatus = async (
    email?: string,
    password?: string
  ): Promise<{ success: boolean; verified: boolean; message?: string; error?: string }> => {
    setIsSubmittingAuth(true);
    setAuthLoadingMessage("VERIFYING FIREBASE CREDENTIALS...");

    try {
      let fbUser = auth.currentUser;

      if (!fbUser && email && password) {
        try {
          const cred = await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
          fbUser = cred.user;
        } catch (e: any) {
          setIsSubmittingAuth(false);
          setAuthLoadingMessage("");
          return {
            success: false,
            verified: false,
            error: getFirebaseErrorMessage(e),
          };
        }
      }

      if (!fbUser) {
        setIsSubmittingAuth(false);
        setAuthLoadingMessage("");
        return {
          success: false,
          verified: false,
          error: "No active verification session. Please sign in to verify.",
        };
      }

      await fbUser.reload();
      // Refresh ID token so Firestore security rules see email_verified: true immediately
      await fbUser.getIdToken(true);

      if (fbUser.emailVerified) {
        await activateAuthenticatedUser(fbUser);

        setIsSubmittingAuth(false);
        setAuthLoadingMessage("");
        return {
          success: true,
          verified: true,
          message: "EMAIL VERIFIED ✓",
        };
      } else {
        setIsSubmittingAuth(false);
        setAuthLoadingMessage("");
        return {
          success: false,
          verified: false,
          message:
            "EMAIL NOT VERIFIED YET. Please click the verification link in the email and try again.",
        };
      }
    } catch (e: any) {
      setIsSubmittingAuth(false);
      setAuthLoadingMessage("");
      return {
        success: false,
        verified: false,
        error: getFirebaseErrorMessage(e),
      };
    }
  };

  const updateProfile = async (
    updated: Partial<UserProfile>
  ): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: "No active user session." };
    const newProfile: UserProfile = {
      ...user,
      ...updated,
      updatedAt: new Date().toISOString(),
    };
    setUser(newProfile);
    try {
      await saveUserProfile(newProfile);
      return { success: true };
    } catch (e: any) {
      return {
        success: false,
        error: e?.message || "Failed to save profile changes to Cloud Firestore.",
      };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        stats,
        isLoading,
        isSubmittingAuth,
        authLoadingMessage,
        syncVersion,
        signup,
        signin,
        signInWithGoogle,
        continueAsGuest,
        signout,
        updateProfile,
        refreshUserData,
        sendResetPasswordEmail,
        resendVerificationLink,
        checkEmailVerifiedStatus,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};

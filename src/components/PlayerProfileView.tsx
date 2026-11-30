import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { UserProfile } from "../types";
import { getRankFromLevel } from "../lib/constants";
import { User, Shield, Award, Edit3, Save, LogOut, Sparkles, ShieldAlert, Loader2, CheckCircle2, AlertTriangle } from "lucide-react";

interface PlayerProfileViewProps {
  onOpenOnboarding: () => void;
  onOpenShareModal: () => void;
}

export const PlayerProfileView: React.FC<PlayerProfileViewProps> = ({
  onOpenOnboarding,
  onOpenShareModal,
}) => {
  const { user, stats, updateProfile, signout } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");

  const [playerName, setPlayerName] = useState(user?.playerName || "");
  const [age, setAge] = useState(user?.age || 25);
  const [heightCm, setHeightCm] = useState(user?.heightCm || 175);
  const [weightKg, setWeightKg] = useState(user?.weightKg || 70);
  const [location, setLocation] = useState(user?.location || "Global");
  const [waterGoalMl, setWaterGoalMl] = useState(user?.waterGoalMl || 2500);
  const [culturalFoodPref, setCulturalFoodPref] = useState(user?.culturalFoodPref || "High Protein");

  useEffect(() => {
    if (user && !isEditing) {
      setPlayerName(user.playerName || "");
      setAge(user.age || 25);
      setHeightCm(user.heightCm || 175);
      setWeightKg(user.weightKg || 70);
      setLocation(user.location || "Global");
      setWaterGoalMl(user.waterGoalMl || 2500);
      setCulturalFoodPref(user.culturalFoodPref || "High Protein");
    }
  }, [user, isEditing]);

  if (!user || !stats) return null;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveMessage("");
    setSaveError("");

    const trimmedName = playerName.trim();
    if (!trimmedName) {
      setSaveError("Player name cannot be empty.");
      return;
    }
    if (age < 10 || age > 120) {
      setSaveError("Age must be between 10 and 120 years.");
      return;
    }
    if (heightCm < 50 || heightCm > 300) {
      setSaveError("Height must be between 50 and 300 cm.");
      return;
    }
    if (weightKg < 20 || weightKg > 400) {
      setSaveError("Weight must be between 20 and 400 kg.");
      return;
    }
    if (waterGoalMl < 250 || waterGoalMl > 15000) {
      setSaveError("Daily water target must be between 250 and 15,000 ml.");
      return;
    }

    setIsSaving(true);
    const res = await updateProfile({
      playerName: trimmedName,
      age: Number(age),
      heightCm: Number(heightCm),
      weightKg: Number(weightKg),
      location: location.trim() || "Global",
      waterGoalMl: Number(waterGoalMl),
      culturalFoodPref: culturalFoodPref.trim(),
    });
    setIsSaving(false);

    if (res.success) {
      setIsEditing(false);
      setSaveMessage("Profile saved and synced to Cloud Firestore.");
    } else {
      setSaveError(res.error || "Failed to update profile.");
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Guest Mode Restriction Banner */}
      {user.isGuest && (
        <div className="p-4 rounded-xl bg-amber-950/80 border border-amber-600/80 text-amber-200 text-xs font-mono flex items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center space-x-2.5">
            <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
            <span>You are in Guest Mode. Sign up to save your progress permanently!</span>
          </div>
        </div>
      )}

      {/* Header Banner */}
      <div className="dark-hero-card bg-gradient-to-r from-neutral-950 via-neutral-900 to-red-950/80 border border-red-900/60 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-red-950 border-2 border-red-600 flex items-center justify-center text-red-500 font-mono font-black text-2xl shadow-lg shadow-red-600/30">
            {user.playerName.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-red-500 uppercase tracking-widest">
                XERON ATHLETE PROFILE
              </span>
              <span className="text-[10px] font-mono bg-red-900/60 text-red-300 border border-red-700/50 px-2 py-0.5 rounded">
                {getRankFromLevel(stats.level) === "XERON TITAN"
                  ? "XERON TITAN"
                  : getRankFromLevel(stats.level) === "S-RANK"
                  ? "S-RANK"
                  : `RANK ${getRankFromLevel(stats.level)}`}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-white uppercase mt-0.5">
              {user.playerName}
            </h1>
            <p className="text-xs font-mono text-gray-300">
              Email: {user.email} • Location: {user.location}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenShareModal}
            className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-bold uppercase tracking-wider shadow-md shadow-red-600/30 flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>SHARE CARD</span>
          </button>

          {!isEditing ? (
            <button
              onClick={() => {
                setSaveMessage("");
                setSaveError("");
                setIsEditing(true);
              }}
              className="px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white text-xs font-mono font-bold uppercase flex items-center space-x-2"
            >
              <Edit3 className="w-4 h-4" />
              <span>EDIT</span>
            </button>
          ) : (
            <button
              onClick={handleSaveProfile}
              disabled={isSaving}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-xs font-mono font-bold uppercase flex items-center space-x-2"
            >
              {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>{isSaving ? "SAVING..." : "SAVE"}</span>
            </button>
          )}
        </div>
      </div>

      {saveMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-700 text-emerald-200 text-xs font-mono flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{saveMessage}</span>
        </div>
      )}

      {saveError && (
        <div className="p-3.5 rounded-xl bg-red-950/80 border border-red-700 text-red-200 text-xs font-mono flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{saveError}</span>
        </div>
      )}

      {/* Profile Details Form / Display */}
      <div className="bg-neutral-950 border border-neutral-800 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
        <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider pb-3 border-b border-neutral-900">
          ATHLETE BIOMETRICS & CONFIGURATION
        </h3>

        <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-mono font-bold text-neutral-400 uppercase mb-1">
              CALLSIGN / PLAYER NAME
            </label>
            <input
              type="text"
              disabled={!isEditing}
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs font-mono text-white disabled:opacity-70"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-neutral-400 uppercase mb-1">
              LOCATION
            </label>
            <input
              type="text"
              disabled={!isEditing}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs font-mono text-white disabled:opacity-70"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-neutral-400 uppercase mb-1">
              AGE (YEARS)
            </label>
            <input
              type="number"
              disabled={!isEditing}
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs font-mono text-white disabled:opacity-70"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-neutral-400 uppercase mb-1">
              HEIGHT (CM)
            </label>
            <input
              type="number"
              disabled={!isEditing}
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value))}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs font-mono text-white disabled:opacity-70"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-neutral-400 uppercase mb-1">
              WEIGHT (KG)
            </label>
            <input
              type="number"
              disabled={!isEditing}
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs font-mono text-white disabled:opacity-70"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-neutral-400 uppercase mb-1">
              DAILY WATER TARGET (ML)
            </label>
            <input
              type="number"
              disabled={!isEditing}
              value={waterGoalMl}
              onChange={(e) => setWaterGoalMl(Number(e.target.value))}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs font-mono text-white disabled:opacity-70"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-mono font-bold text-neutral-400 uppercase mb-1">
              CULTURAL / DIETARY PREFERENCE
            </label>
            <input
              type="text"
              disabled={!isEditing}
              value={culturalFoodPref}
              onChange={(e) => setCulturalFoodPref(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2.5 text-xs font-mono text-white disabled:opacity-70"
            />
          </div>
        </form>

        <div className="pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={onOpenOnboarding}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-mono font-bold text-neutral-300 uppercase"
          >
            RE-RUN FULL ONBOARDING SETUP
          </button>

          <button
            onClick={signout}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-red-950/80 hover:bg-red-900 border border-red-800 text-xs font-mono font-bold text-red-300 uppercase flex items-center justify-center space-x-2"
          >
            <LogOut className="w-4 h-4" />
            <span>SIGN OUT OF XERON</span>
          </button>
        </div>
      </div>
    </div>
  );
};

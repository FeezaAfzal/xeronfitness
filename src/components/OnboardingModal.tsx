import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { UserProfile } from "../types";
import { BRAND_NAME, BRAND_LOGO_URL } from "../lib/constants";
import { Shield, Sparkles, Check, ArrowRight, Loader2, AlertTriangle } from "lucide-react";

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onComplete }) => {
  const { user, updateProfile } = useAuth();

  const [step, setStep] = useState(1);

  const [playerName, setPlayerName] = useState(user?.playerName || "Warrior");
  const [age, setAge] = useState(user?.age || 25);
  const [heightCm, setHeightCm] = useState(user?.heightCm || 175);
  const [weightKg, setWeightKg] = useState(user?.weightKg || 70);

  const [fitnessLevel, setFitnessLevel] = useState<UserProfile["fitnessLevel"]>(
    user?.fitnessLevel || "Intermediate"
  );
  const [selectedGoals, setSelectedGoals] = useState<string[]>(
    user?.fitnessGoals || ["Build Muscle", "Improve Stamina"]
  );

  const [availableEquipment, setAvailableEquipment] = useState<string[]>(
    user?.availableEquipment || ["Bodyweight", "Dumbbells"]
  );
  const [workoutDurationMins, setWorkoutDurationMins] = useState(
    user?.workoutDurationMins || 45
  );
  const [preferredWorkoutTime, setPreferredWorkoutTime] = useState(
    user?.preferredWorkoutTime || "17:30"
  );

  const [wakeTime, setWakeTime] = useState(user?.wakeTime || "07:00");
  const [sleepTime, setSleepTime] = useState(user?.sleepTime || "23:00");
  const [waterGoalMl, setWaterGoalMl] = useState(user?.waterGoalMl || 2500);

  const [culturalFoodPref, setCulturalFoodPref] = useState(user?.culturalFoodPref || "High Protein");
  const [location, setLocation] = useState(user?.location || "Global");
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    if (isOpen && user) {
      setPlayerName(user.playerName || "Warrior");
      setAge(user.age || 25);
      setHeightCm(user.heightCm || 175);
      setWeightKg(user.weightKg || 70);
      setFitnessLevel(user.fitnessLevel || "Intermediate");
      setSelectedGoals(user.fitnessGoals || ["Build Muscle", "Improve Stamina"]);
      setAvailableEquipment(user.availableEquipment || ["Bodyweight", "Dumbbells"]);
      setWorkoutDurationMins(user.workoutDurationMins || 45);
      setPreferredWorkoutTime(user.preferredWorkoutTime || "17:30");
      setWakeTime(user.wakeTime || "07:00");
      setSleepTime(user.sleepTime || "23:00");
      setWaterGoalMl(user.waterGoalMl || 2500);
      setCulturalFoodPref(user.culturalFoodPref || "High Protein");
      setLocation(user.location || "Global");
      setSaveError("");
      setStep(1);
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const goalOptions = [
    "Lose Weight",
    "Look Better",
    "Build Muscle",
    "Improve Stamina",
    "General Fitness",
    "Improve Strength",
  ];

  const equipmentOptions = [
    "Bodyweight",
    "Dumbbells",
    "Barbells",
    "Resistance Bands",
    "Pull-up Bar",
    "Gym Machines",
    "Full Gym",
  ];

  const toggleGoal = (goal: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const toggleEquipment = (eq: string) => {
    setAvailableEquipment((prev) =>
      prev.includes(eq) ? prev.filter((e) => e !== eq) : [...prev, eq]
    );
  };

  const handleFinish = async () => {
    setSaveError("");
    setIsSaving(true);
    const res = await updateProfile({
      playerName: playerName.trim() || "Warrior",
      age: Math.min(120, Math.max(10, Number(age) || 24)),
      heightCm: Math.min(300, Math.max(50, Number(heightCm) || 175)),
      weightKg: Math.min(400, Math.max(20, Number(weightKg) || 70)),
      fitnessLevel,
      fitnessGoals: selectedGoals.length > 0 ? selectedGoals.slice(0, 10) : ["General Fitness"],
      availableEquipment: availableEquipment.length > 0 ? availableEquipment.slice(0, 15) : ["Bodyweight"],
      workoutDurationMins: Math.min(480, Math.max(5, Number(workoutDurationMins) || 45)),
      preferredWorkoutTime,
      wakeTime,
      sleepTime,
      waterGoalMl: Math.min(15000, Math.max(250, Number(waterGoalMl) || 2500)),
      culturalFoodPref,
      location: location.trim() || "Global",
    });
    setIsSaving(false);
    if (res.success) {
      onComplete();
    } else {
      setSaveError(res.error || "Failed to save onboarding configuration.");
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-lg flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-2xl bg-neutral-950 border border-red-900/80 rounded-2xl shadow-2xl shadow-red-950/60 my-auto flex flex-col max-h-[calc(100vh-2rem)] sm:max-h-[90vh] overflow-hidden relative">
        {/* Header Branding */}
        <div className="flex items-center justify-between border-b border-neutral-800 p-5 sm:p-6 shrink-0 bg-neutral-950 z-10">
          <div className="flex items-center space-x-3">
            <img
              src={BRAND_LOGO_URL}
              alt="XERON Logo"
              className="h-9 w-auto rounded object-contain border border-red-600/50"
            />
            <div>
              <h2 className="text-lg font-black font-mono tracking-wider text-white uppercase">
                ATHLETE ONBOARDING MATRIX
              </h2>
              <p className="text-xs font-mono text-red-500 font-bold uppercase tracking-widest">
                STEP {step} OF 4
              </p>
            </div>
          </div>
          <div className="flex space-x-1">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`w-3 h-3 rounded-full border ${
                  s === step
                    ? "bg-red-600 border-red-500 shadow-sm shadow-red-500"
                    : s < step
                    ? "bg-red-900/60 border-red-800"
                    : "bg-neutral-900 border-neutral-800"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto custom-modal-scroll p-5 sm:p-6 space-y-6">

        {/* STEP 1: BIOMETRIC PROFILE */}
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-base font-mono font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Shield className="w-4 h-4 text-red-500" />
              <span>1. ATHLETE BIOMETRIC PROFILE</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                  PLAYER NAME / CALLSIGN *
                </label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                  AGE (YEARS)
                </label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                  HEIGHT (CM)
                </label>
                <input
                  type="number"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                  WEIGHT (KG)
                </label>
                <input
                  type="number"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                LOCATION / TIMEZONE REGION
              </label>
              <input
                type="text"
                placeholder="e.g. New York, London, Tokyo"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
              />
            </div>
          </div>
        )}

        {/* STEP 2: FITNESS LEVEL & GOALS */}
        {step === 2 && (
          <div className="space-y-4">
            <h3 className="text-base font-mono font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-red-500" />
              <span>2. FITNESS LEVEL & GOALS</span>
            </h3>

            <div>
              <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-2">
                SELECT ATHLETIC EXPERIENCE LEVEL
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {(["Beginner", "Intermediate", "Advanced", "Elite", "Athlete"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setFitnessLevel(lvl)}
                    className={`py-2 px-2 rounded-xl text-xs font-mono font-bold uppercase transition-all ${
                      fitnessLevel === lvl
                        ? "bg-red-600 text-white border border-red-400 shadow-md shadow-red-600/40"
                        : "bg-neutral-900 text-neutral-400 border border-neutral-800 hover:text-white"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-2">
                TARGET FITNESS GOALS (SELECT ALL THAT APPLY)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {goalOptions.map((goal) => {
                  const isSelected = selectedGoals.includes(goal);
                  return (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => toggleGoal(goal)}
                      className={`p-3 rounded-xl text-xs font-mono font-bold text-left flex items-center justify-between transition-all ${
                        isSelected
                          ? "bg-red-950/80 border border-red-600 text-red-200"
                          : "bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white"
                      }`}
                    >
                      <span>{goal}</span>
                      {isSelected && <Check className="w-4 h-4 text-red-500" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: EQUIPMENT & WORKOUT PREFERENCES */}
        {step === 3 && (
          <div className="space-y-4">
            <h3 className="text-base font-mono font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Shield className="w-4 h-4 text-red-500" />
              <span>3. EQUIPMENT & TRAINING SCHEDULE</span>
            </h3>

            <div>
              <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-2">
                AVAILABLE TRAINING EQUIPMENT
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {equipmentOptions.map((eq) => {
                  const isSelected = availableEquipment.includes(eq);
                  return (
                    <button
                      key={eq}
                      type="button"
                      onClick={() => toggleEquipment(eq)}
                      className={`p-2.5 rounded-xl text-xs font-mono font-bold text-left flex items-center justify-between transition-all ${
                        isSelected
                          ? "bg-red-950/80 border border-red-600 text-red-200"
                          : "bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white"
                      }`}
                    >
                      <span>{eq}</span>
                      {isSelected && <Check className="w-4 h-4 text-red-500" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                  WORKOUT DURATION (MINUTES)
                </label>
                <input
                  type="number"
                  value={workoutDurationMins}
                  onChange={(e) => setWorkoutDurationMins(Number(e.target.value))}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                  PREFERRED WORKOUT TIME
                </label>
                <input
                  type="time"
                  value={preferredWorkoutTime}
                  onChange={(e) => setPreferredWorkoutTime(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: LIFESTYLE, SLEEP & NUTRITION */}
        {step === 4 && (
          <div className="space-y-4">
            <h3 className="text-base font-mono font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-red-500" />
              <span>4. TIMETABLE, SLEEP & NUTRITION</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                  DAILY WAKE TIME
                </label>
                <input
                  type="time"
                  value={wakeTime}
                  onChange={(e) => setWakeTime(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                  DAILY SLEEP TIME
                </label>
                <input
                  type="time"
                  value={sleepTime}
                  onChange={(e) => setSleepTime(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                  WATER TARGET (ML)
                </label>
                <input
                  type="number"
                  step="250"
                  value={waterGoalMl}
                  onChange={(e) => setWaterGoalMl(Number(e.target.value))}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                OPTIONAL CULTURAL / DIETARY PREFERENCE
              </label>
              <input
                type="text"
                placeholder="e.g. High Protein, Vegetarian, Halal, Vegan, Keto"
                value={culturalFoodPref}
                onChange={(e) => setCulturalFoodPref(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-sm text-white font-mono"
              />
            </div>
          </div>
        )}
          {saveError && (
            <div className="p-3 rounded-xl bg-red-950/90 border border-red-700 text-red-200 text-xs font-mono flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{saveError}</span>
            </div>
          )}
        </div>

        {/* Footer Navigation Buttons */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-t border-neutral-900 shrink-0 bg-neutral-950 z-10">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              disabled={isSaving}
              className="px-5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-xs font-mono font-bold uppercase text-neutral-300 disabled:opacity-50"
            >
              PREVIOUS
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-black uppercase tracking-wider flex items-center space-x-2"
            >
              <span>NEXT STEP</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              disabled={isSaving}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 disabled:opacity-60 text-white text-sm font-mono font-black uppercase tracking-wider shadow-lg shadow-red-600/40 flex items-center space-x-2"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>SAVING PROFILE...</span>
                </>
              ) : (
                <>
                  <span>FINISH & ENTER COMMAND CENTER</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

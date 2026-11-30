import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { RoutineItem } from "../types";
import { 
  getRoutineItems, 
  saveRoutineItems, 
  getRoutineCompletions, 
  toggleRoutineCompletion, 
  getTodayDateString,
  sortRoutineItems
} from "../lib/storage";
import { 
  Clock, 
  Plus, 
  CheckCircle2, 
  Trash2, 
  Edit3, 
  Bell, 
  BellOff, 
  GripVertical, 
  Check, 
  X,
  Sun,
  Coffee,
  Droplet,
  Utensils,
  Dumbbell,
  Moon,
  Activity
} from "lucide-react";

interface MyRoutineViewProps {
  onTriggerCelebration: (title: string, xp: number) => void;
}

export const MyRoutineView: React.FC<MyRoutineViewProps> = ({ onTriggerCelebration }) => {
  const { user, refreshUserData } = useAuth();
  const todayStr = getTodayDateString();

  const [routineItems, setRoutineItems] = useState<RoutineItem[]>(() =>
    getRoutineItems(user?.id || "")
  );

  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    getRoutineCompletions(user?.id || "", todayStr)
  );

  // Modal / Form state for Add or Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<RoutineItem | null>(null);

  const [formTime, setFormTime] = useState("08:00 AM");
  const [formTitle, setFormTitle] = useState("");
  const [formCategory, setFormCategory] = useState("General");
  const [formNotes, setFormNotes] = useState("");
  const [formReminder, setFormReminder] = useState(true);

  if (!user) return null;

  const handleToggleCompletion = (itemId: string) => {
    const updated = toggleRoutineCompletion(user.id, itemId, todayStr);
    const wasAdded = updated.includes(itemId);
    setCompletedIds(updated);
    refreshUserData();

    if (wasAdded) {
      onTriggerCelebration("ROUTINE ITEM COMPLETED!", 10);
    }
  };

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormTime("08:00 AM");
    setFormTitle("");
    setFormCategory("General");
    setFormNotes("");
    setFormReminder(true);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: RoutineItem) => {
    setEditingItem(item);
    setFormTime(item.time);
    setFormTitle(item.title);
    setFormCategory(item.category);
    setFormNotes(item.notes || "");
    setFormReminder(item.reminderEnabled);
    setIsModalOpen(true);
  };

  const handleDelete = (itemId: string) => {
    const updated = routineItems.filter((i) => i.id !== itemId);
    setRoutineItems(updated);
    saveRoutineItems(user.id, updated);
  };

  const handleToggleEnable = (itemId: string) => {
    const updated = routineItems.map((i) =>
      i.id === itemId ? { ...i, enabled: !i.enabled } : i
    );
    setRoutineItems(updated);
    saveRoutineItems(user.id, updated);
  };

  const handleToggleReminder = (itemId: string) => {
    const updated = routineItems.map((i) =>
      i.id === itemId ? { ...i, reminderEnabled: !i.reminderEnabled } : i
    );
    setRoutineItems(updated);
    saveRoutineItems(user.id, updated);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    let updated: RoutineItem[];

    if (editingItem) {
      updated = routineItems.map((i) =>
        i.id === editingItem.id
          ? {
              ...i,
              time: formTime,
              title: formTitle.trim(),
              category: formCategory,
              notes: formNotes.trim(),
              reminderEnabled: formReminder,
            }
          : i
      );
    } else {
      const newItem: RoutineItem = {
        id: `rtn_${Date.now()}`,
        userId: user.id,
        time: formTime,
        title: formTitle.trim(),
        category: formCategory,
        iconName: "Clock",
        notes: formNotes.trim(),
        enabled: true,
        reminderEnabled: formReminder,
        reminderTime: formTime,
        order: routineItems.length + 1,
      };
      updated = [...routineItems, newItem];
    }

    const sortedList = sortRoutineItems(updated);
    setRoutineItems(sortedList);
    saveRoutineItems(user.id, sortedList);

    setIsModalOpen(false);
  };

  const enabledItems = routineItems.filter((i) => i.enabled);
  const completedCount = enabledItems.filter((i) => completedIds.includes(i.id)).length;
  const progressPercent = enabledItems.length > 0 ? Math.round((completedCount / enabledItems.length) * 100) : 0;

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="dark-hero-card bg-gradient-to-r from-neutral-950 via-neutral-900 to-red-950/80 border border-red-900/60 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-red-500 uppercase tracking-widest mb-1">
              <Clock className="w-4 h-4 text-red-500" />
              <span>XERON ATHLETIC TIMETABLE MATRIX</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black font-mono tracking-tight text-white uppercase">
              MY DAILY ROUTINE
            </h1>
            <p className="text-xs sm:text-sm font-mono text-gray-300 mt-1">
              Structured daily schedule for peak discipline, workout consistency, hydration, and recovery.
            </p>
          </div>

          <button
            onClick={handleOpenAdd}
            className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-red-600/30 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>ADD ROUTINE ITEM</span>
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="mt-6 pt-4 border-t border-neutral-800">
          <div className="flex justify-between items-center text-xs font-mono text-neutral-300 mb-1.5">
            <span>TODAY'S SCHEDULE PROGRESS: {completedCount} / {enabledItems.length} COMPLETED</span>
            <span className="font-bold text-red-400">{progressPercent}% DONE</span>
          </div>
          <div className="w-full bg-neutral-900 h-3 rounded-full overflow-hidden border border-neutral-800 p-0.5">
            <div
              className="bg-gradient-to-r from-red-600 to-red-500 h-full rounded-full transition-all duration-500 shadow-sm shadow-red-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Routine Items Timeline */}
      <div className="space-y-3">
        {routineItems.map((item) => {
          const isDone = completedIds.includes(item.id);

          return (
            <div
              key={item.id}
              className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                !item.enabled
                  ? "bg-neutral-950/40 border-neutral-900 opacity-50"
                  : isDone
                  ? "bg-red-950/20 border-red-900/50 text-neutral-300"
                  : "bg-neutral-950 border-neutral-800 hover:border-red-900/60 text-white"
              }`}
            >
              <div className="flex items-start space-x-4">
                <button
                  disabled={!item.enabled}
                  onClick={() => handleToggleCompletion(item.id)}
                  className={`mt-1 w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${
                    isDone
                      ? "bg-red-600 border-red-500 text-white"
                      : "bg-neutral-900 border-neutral-700 hover:border-red-500"
                  }`}
                >
                  {isDone && <CheckCircle2 className="w-4 h-4" />}
                </button>

                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold text-red-400 bg-neutral-900 border border-neutral-800 px-2.5 py-0.5 rounded">
                      {item.time}
                    </span>
                    <span className="text-[10px] font-mono text-neutral-400 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded uppercase">
                      {item.category}
                    </span>
                  </div>

                  <h3 className={`text-base font-mono font-bold mt-1 ${isDone ? "line-through text-neutral-400" : "text-white"}`}>
                    {item.title}
                  </h3>

                  {item.notes && (
                    <p className="text-xs text-neutral-400 mt-0.5 font-sans">
                      {item.notes}
                    </p>
                  )}
                </div>
              </div>

              {/* Actions / Toggles */}
              <div className="flex items-center space-x-2 self-end sm:self-center">
                {/* Reminder toggle */}
                <button
                  onClick={() => handleToggleReminder(item.id)}
                  className={`p-2 rounded-lg border transition-all ${
                    item.reminderEnabled
                      ? "bg-red-950/80 border-red-800 text-red-400"
                      : "bg-neutral-900 border-neutral-800 text-neutral-500"
                  }`}
                  title={item.reminderEnabled ? "Reminder Active" : "Reminder Disabled"}
                >
                  {item.reminderEnabled ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                </button>

                {/* Enable/Disable toggle */}
                <button
                  onClick={() => handleToggleEnable(item.id)}
                  className={`px-2.5 py-1 rounded-lg border text-[10px] font-mono font-bold transition-all ${
                    item.enabled
                      ? "bg-emerald-950/60 border-emerald-800 text-emerald-400"
                      : "bg-neutral-900 border-neutral-800 text-neutral-500"
                  }`}
                >
                  {item.enabled ? "ACTIVE" : "PAUSED"}
                </button>

                {/* Edit */}
                <button
                  onClick={() => handleOpenEdit(item)}
                  className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white"
                  title="Edit Item"
                >
                  <Edit3 className="w-4 h-4" />
                </button>

                {/* Delete */}
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-red-900 text-neutral-500 hover:text-red-400"
                  title="Delete Item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal for Add / Edit Routine Item */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-neutral-950 border border-red-900/80 rounded-2xl shadow-2xl p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-mono font-black text-white uppercase mb-4">
              {editingItem ? "EDIT ROUTINE ITEM" : "ADD NEW ROUTINE ITEM"}
            </h3>

            <form onSubmit={handleSaveForm} className="space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                  SCHEDULED TIME *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 07:30 AM, 18:00"
                  value={formTime}
                  onChange={(e) => setFormTime(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2 text-sm text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                  ACTIVITY TITLE *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Post-workout Protein Shake, Cold Shower"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2 text-sm text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                  CATEGORY
                </label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2 text-sm text-white font-mono"
                >
                  <option value="Wake Up">Wake Up</option>
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Workout">Workout</option>
                  <option value="Water">Water / Hydration</option>
                  <option value="Stretching">Stretching / Mobility</option>
                  <option value="Sleep">Sleep / Recovery</option>
                  <option value="General">General Task</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-neutral-300 uppercase mb-1">
                  NOTES / INSTRUCTIONS
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. 500ml water + electrolyte tablet"
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 rounded-xl px-4 py-2 text-xs text-white font-mono"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="reminderChk"
                  checked={formReminder}
                  onChange={(e) => setFormReminder(e.target.checked)}
                  className="rounded border-neutral-800 text-red-600 focus:ring-red-600 bg-neutral-900"
                />
                <label htmlFor="reminderChk" className="text-xs font-mono text-neutral-300">
                  ENABLE NOTIFICATION REMINDER FOR THIS ITEM
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-neutral-900">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-900 text-neutral-400 hover:text-white text-xs font-mono"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-bold uppercase shadow-md shadow-red-600/30"
                >
                  SAVE ITEM
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

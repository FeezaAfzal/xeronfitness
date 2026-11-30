import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getNotifications, markNotificationRead } from "../lib/storage";
import { X, Bell, CheckCircle2, Award, Shield, Target, Dumbbell } from "lucide-react";

interface NotificationCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationCenterModal: React.FC<NotificationCenterModalProps> = ({ isOpen, onClose }) => {
  const { user, refreshUserData } = useAuth();
  const [notifications, setNotifications] = useState(() => getNotifications(user?.id || ""));
  const [permissionState, setPermissionState] = useState<NotificationPermission>(
    typeof Notification !== "undefined" ? Notification.permission : "default"
  );

  useEffect(() => {
    if (isOpen && user?.id) {
      setNotifications(getNotifications(user.id));
    }
  }, [isOpen, user?.id]);

  if (!isOpen || !user) return null;

  const handleRequestPermission = async () => {
    if (typeof Notification !== "undefined") {
      const res = await Notification.requestPermission();
      setPermissionState(res);
      if (res === "granted") {
        new Notification("XERON System Notifications Enabled", {
          body: "You will receive system reminders for workouts and quest expirations.",
          icon: "/favicon.ico",
        });
      }
    }
  };

  const handleMarkRead = (id: string) => {
    markNotificationRead(user.id, id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    refreshUserData();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex justify-end">
      <div className="w-full max-w-md bg-neutral-950 border-l border-red-900/60 h-full p-6 flex flex-col space-y-4 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-900">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-red-500" />
            <h3 className="text-base font-mono font-bold text-white uppercase tracking-wider">
              XERON NOTIFICATION MATRIX
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-neutral-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* System Notification Request Card */}
        <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-bold text-white uppercase">BROWSER NOTIFICATIONS</span>
            <span className="text-neutral-400 font-bold uppercase">{permissionState}</span>
          </div>
          <p className="text-[11px] font-mono text-neutral-400">
            Enable OS notifications for daily quest reminders, hydration alerts, and level-up milestones.
          </p>
          {permissionState !== "granted" && (
            <button
              onClick={handleRequestPermission}
              className="mt-2 w-full py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-mono font-bold uppercase rounded-lg shadow-sm shadow-red-600/30"
            >
              ENABLE SYSTEM NOTIFICATIONS
            </button>
          )}
        </div>

        {/* Notification List */}
        <div className="space-y-2.5 flex-1 overflow-y-auto">
          {notifications.length === 0 ? (
            <p className="text-xs font-mono text-neutral-500 text-center py-8">
              No notifications yet. Complete workouts and quests to receive alerts!
            </p>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => handleMarkRead(n.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                  n.read
                    ? "bg-neutral-950 border-neutral-900 text-neutral-400 opacity-70"
                    : "bg-neutral-900 border-red-900/60 text-white"
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono font-bold mb-1">
                  <span className="text-red-400 uppercase">{n.title}</span>
                  <span className="text-neutral-500">
                    {new Date(n.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
                <p className="text-xs font-sans text-neutral-300">{n.message}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

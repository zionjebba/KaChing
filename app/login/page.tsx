"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

const DEMO_EMAIL = "admin@kaching.com";
const DEMO_PASSWORD = "password123";
const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION = 30000; // 30 seconds in milliseconds

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@store.com");
  const [password, setPassword] = useState("password123");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  
  // Rate limiting state
  const [attempts, setAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(0);

  // Live countdown timer
  useEffect(() => {
    if (!lockedUntil) {
      setTimeLeft(0);
      return;
    }

    const updateTimer = () => {
      const remaining = Math.max(0, Math.ceil((lockedUntil - Date.now()) / 1000));
      setTimeLeft(remaining);
      
      // Auto-reset when timer reaches zero
      if (remaining === 0) {
        setLockedUntil(null);
        setAttempts(0);
        setError("");
      }
    };

    // Update immediately
    updateTimer();

    // Update every second
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [lockedUntil]);

  const isLocked = timeLeft > 0;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    
    setError("");

    if (isLocked) {
      setError(`Too many attempts. Please wait ${timeLeft} seconds.`);
      return;
    }

    // Validate fields
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      // Increment attempts
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      // Check if we should lock
      if (newAttempts >= MAX_ATTEMPTS) {
        const lockTime = Date.now() + LOCKOUT_DURATION;
        setLockedUntil(lockTime);
        setError(`Too many failed attempts. Please wait 30 seconds.`);
      } else {
        const attemptsLeft = MAX_ATTEMPTS - newAttempts;
        setError(`Invalid email or password. ${attemptsLeft} attempt${attemptsLeft > 1 ? "s" : ""} left.`);
      }
      return;
    }

    // Success - reset attempts and navigate
    setAttempts(0);
    setLockedUntil(null);
    router.push("/dashboard");
  };

  // Format time for display
  const formatTime = (seconds: number): string => {
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-[400px]">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-zinc-950 px-8 pt-8 pb-6">
            <p className="font-display font-black text-2xl text-white tracking-tight">
              Ka<span className="text-blue-500">Ching</span>
            </p>
            <p className="text-zinc-400 text-sm mt-1">Inventory Management System</p>
          </div>

          {/* Login Form */}
          <div className="px-8 py-8">
            <h2 className="font-display font-bold text-xl text-zinc-900 mb-1">Welcome back</h2>
            <p className="text-sm text-zinc-400 mb-6">Sign in to your account to continue</p>

            {/* Error message with animated timer */}
            {error && (
              <div className={`rounded-xl px-4 py-3 text-sm mb-5 flex items-center gap-2 transition-all ${
                isLocked 
                  ? "bg-orange-50 border border-orange-200 text-orange-700" 
                  : "bg-red-50 border border-red-100 text-red-700"
              }`}>
                <span className={isLocked ? "text-orange-500" : "text-red-500"}>⚠</span>
                <span className="flex-1">{error}</span>
                {isLocked && (
                  <div className="flex items-center gap-1.5 bg-orange-100 rounded-lg px-2 py-1">
                    <div className="w-1 h-1 bg-orange-500 rounded-full animate-pulse" />
                    <span className="font-mono font-bold text-orange-700 tabular-nums">
                      {formatTime(timeLeft)}
                    </span>
                  </div>
                )}
              </div>
            )}

            <form onSubmit={submit} className="space-y-4">
              {/* Email field */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">
                  Email address
                </label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    disabled={isLocked}
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-zinc-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-zinc-50 disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Password field */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">
                  Password
                </label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
                  <input
                    type={show ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    disabled={isLocked}
                    className="w-full pl-10 pr-11 py-2.5 text-sm border border-zinc-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-zinc-50 disabled:cursor-not-allowed"
                  />
                  <button
                    type="button"
                    onClick={() => setShow((s) => !s)}
                    disabled={isLocked}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 transition-colors disabled:opacity-50"
                  >
                    {show ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {/* Submit button with timer */}
              <button
                type="submit"
                disabled={isLocked}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-colors shadow-sm mt-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-600 relative overflow-hidden"
              >
                {isLocked ? (
                  <span className="flex items-center justify-center gap-2">
                    <span>Locked</span>
                    
                  </span>
                ) : (
                  "Sign in"
                )}
              </button>
            </form>

            {/* Helper links */}
            <div className="flex items-center justify-between mt-5">
              <p className="text-xs text-zinc-400">
                Demo: admin@kaching.com / password123
              </p>
              <button
                type="button"
                className="text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors"
                onClick={() => setError("Password reset is not available in this demo.")}
              >
                Forgot password?
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import { useEffect, useState, type FormEvent } from "react";
import { X, AlertCircle } from "lucide-react";
import type { AuthUser } from "@/src/types/travel";
import { signIn, signUp } from "@/src/services/authService";

interface AuthModalProps {
  isOpen: boolean;
  initialMode: "login" | "signup";
  onClose: () => void;
  onSuccess: (user: AuthUser) => void;
}

export function AuthModal({ isOpen, initialMode, onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setMode(initialMode);
    setError("");
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const user =
        mode === "signup"
          ? signUp({ name, email, password })
          : signIn({ email, password });
      setName("");
      setEmail("");
      setPassword("");
      onSuccess(user);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1B2C]/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[440px] rounded-[26px] border border-[#DDD4C6] bg-[#F7F3EC] p-8 shadow-float animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-[#5C636C] hover:bg-[#E7E0D3] hover:text-[#0E1B2C] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B9975B]">
          {mode === "signup" ? "Create your account" : "Welcome back"}
        </p>
        <h2
          id="auth-modal-title"
          className="mt-2 font-display text-[32px] font-medium leading-tight tracking-[-0.01em] text-[#0E1B2C]"
        >
          {mode === "signup" ? "Start saving your trips" : "Log in to DREAMTRIP AI"}
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-[#64748B]">
          Save itineraries, edit plans, and export PDFs inside your personal workspace.
        </p>

        <div className="mt-5 rounded-xl bg-[#EAE2D4] p-1 grid grid-cols-2">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={`rounded-lg py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
              mode === "login" ? "bg-white text-[#142B45] shadow-sm" : "text-[#64748B]"
            }`}
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setError("");
            }}
            className={`rounded-lg py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
              mode === "signup" ? "bg-white text-[#142B45] shadow-sm" : "text-[#64748B]"
            }`}
          >
            Sign up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {mode === "signup" && (
            <div>
              <label htmlFor="auth-name" className="block text-[13px] font-medium text-[#142B45]">
                Full name
              </label>
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sophia Laurent"
                className="mt-1.5 w-full rounded-xl border border-[#142B45]/15 bg-[#FAF7F2] px-4 py-3 text-[15px] text-[#142B45] placeholder:text-[#64748B]/70 focus:border-[#B9975B] focus:bg-white focus:outline-none"
                required
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-[13px] font-medium text-[#142B45]">
              Email address
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-[#142B45]/15 bg-[#FAF7F2] px-4 py-3 text-[15px] text-[#142B45] placeholder:text-[#64748B]/70 focus:border-[#B9975B] focus:bg-white focus:outline-none"
              required
            />
          </div>

          <div>
            <label htmlFor="auth-password" className="block text-[13px] font-medium text-[#142B45]">
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === "signup" ? "Minimum 6 characters" : "Enter password"}
              className="mt-1.5 w-full rounded-xl border border-[#142B45]/15 bg-[#FAF7F2] px-4 py-3 text-[15px] text-[#142B45] placeholder:text-[#64748B]/70 focus:border-[#B9975B] focus:bg-white focus:outline-none"
              required
            />
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-[13px] text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-[14px] bg-[#0E1B2C] px-6 py-3.5 text-[14.5px] font-medium text-[#F7F3EC] shadow-sm hover:bg-[#192D48] transition-colors cursor-pointer"
          >
            {mode === "signup" ? "Create account" : "Log in"}
          </button>
        </form>

        <p className="mt-5 text-center text-[12px] leading-relaxed text-[#64748B]">
          Accounts and saved itineraries are stored locally in this browser for your preview session.
        </p>
      </div>
    </div>
  );
}

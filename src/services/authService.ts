import type { AuthUser } from "@/src/types/travel";

/**
 * Local workspace authentication service.
 * Designed with a Supabase-Auth-compatible interface so swapping to
 * Supabase Auth later requires updating only this module.
 */

const SESSION_KEY = "dreamtrip_auth_session_v1";
const USERS_KEY = "dreamtrip_local_users_v1";

interface StoredAccount extends AuthUser {
  passwordHash: string;
}

function simpleHash(input: string): string {
  // Lightweight non-cryptographic local workspace check (MVP local demo only).
  let hash = 5381;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 33) ^ input.charCodeAt(i);
  }
  return `dt_${(hash >>> 0).toString(16)}`;
}

function loadAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts: StoredAccount[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(accounts));
}

export function getCurrentUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export function signUp(params: {
  name: string;
  email: string;
  password: string;
}): AuthUser {
  const name = params.name.trim();
  const email = params.email.trim().toLowerCase();
  const password = params.password;

  if (name.length < 2) {
    throw new Error("Please enter your full name.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Please enter a valid email address.");
  }
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters long.");
  }

  const accounts = loadAccounts();
  if (accounts.some((acc) => acc.email === email)) {
    throw new Error("An account with this email already exists in this browser. Try logging in.");
  }

  const account: StoredAccount = {
    id: `usr_${Date.now()}`,
    name,
    email,
    createdAt: new Date().toISOString(),
    passwordHash: simpleHash(password),
  };

  saveAccounts([...accounts, account]);
  const publicUser: AuthUser = {
    id: account.id,
    name: account.name,
    email: account.email,
    createdAt: account.createdAt,
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
  window.dispatchEvent(new Event("dreamtrip-auth-changed"));
  return publicUser;
}

export function signIn(params: { email: string; password: string }): AuthUser {
  const email = params.email.trim().toLowerCase();
  const password = params.password;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Please enter a valid email address.");
  }
  if (!password) {
    throw new Error("Please enter your password.");
  }

  const accounts = loadAccounts();
  const match = accounts.find((acc) => acc.email === email);
  if (!match || match.passwordHash !== simpleHash(password)) {
    throw new Error("No matching local account found. Check your details or sign up first.");
  }

  const publicUser: AuthUser = {
    id: match.id,
    name: match.name,
    email: match.email,
    createdAt: match.createdAt,
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
  window.dispatchEvent(new Event("dreamtrip-auth-changed"));
  return publicUser;
}

export function signOut(): void {
  localStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new Event("dreamtrip-auth-changed"));
}

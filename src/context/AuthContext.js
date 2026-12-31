import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Local demonstration AuthContext using AsyncStorage.
 *
 * IMPORTANT: This is a local prototype for learning/demo purposes ONLY.
 * Do NOT store plaintext passwords in a production deployment—replace this
 * with a secure authentication provider (e.g., Firebase Auth, Supabase Auth,
 * or a backend using bcrypt/Argon2 + short-lived tokens) before real-world release.
 */

const USERS_STORAGE_KEY = '@rescueplay:users';
const SESSION_STORAGE_KEY = '@rescueplay:session';

const AuthContext = createContext(null);

function normalizeEmail(email) {
  return typeof email === 'string' ? email.trim().toLowerCase() : '';
}

function generateUserId() {
  return `rp_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function sanitizeUser(record) {
  return {
    id: record.id,
    name: record.name,
    email: record.email,
    createdAt: record.createdAt,
  };
}

async function readUsers() {
  const raw = await AsyncStorage.getItem(USERS_STORAGE_KEY);
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
}

async function writeUsers(users) {
  await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

function isValidSession(session) {
  return Boolean(
    session &&
      typeof session === 'object' &&
      typeof session.id === 'string' &&
      session.id.trim() &&
      typeof session.email === 'string' &&
      session.email.trim()
  );
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      try {
        const rawSession = await AsyncStorage.getItem(SESSION_STORAGE_KEY);
        if (!rawSession) {
          return;
        }

        const parsed = JSON.parse(rawSession);
        if (isValidSession(parsed)) {
          if (isMounted) {
            setUser(sanitizeUser(parsed));
          }
        } else {
          // Clear invalid/corrupted session entry safely
          await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
        }
      } catch (err) {
        console.warn('[AuthContext] Failed to restore session:', err);
        try {
          await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
        } catch (_) {
          // Ignore cleanup error
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    restoreSession();
    return () => {
      isMounted = false;
    };
  }, []);

  const register = useCallback(async ({ name, email, password }) => {
    try {
      const normalizedEmail = normalizeEmail(email);
      const trimmedName = typeof name === 'string' ? name.trim() : '';

      const users = await readUsers();
      const exists = users.some((u) => normalizeEmail(u.email) === normalizedEmail);
      if (exists) {
        return {
          ok: false,
          error: 'An account with this email already exists. Please log in instead.',
        };
      }

      const newUser = {
        id: generateUserId(),
        name: trimmedName,
        email: normalizedEmail,
        // Prototype-only: never store plaintext passwords in production.
        password,
        createdAt: new Date().toISOString(),
      };

      const nextUsers = [...users, newUser];
      await writeUsers(nextUsers);

      const sessionUser = sanitizeUser(newUser);
      await AsyncStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
      setUser(sessionUser);

      return { ok: true, user: sessionUser };
    } catch (err) {
      console.warn('[AuthContext] Register failed:', err);
      return { ok: false, error: 'Unable to create account right now. Please try again.' };
    }
  }, []);

  const login = useCallback(async ({ email, password }) => {
    try {
      const normalizedEmail = normalizeEmail(email);
      const users = await readUsers();
      const matched = users.find((u) => normalizeEmail(u.email) === normalizedEmail);

      if (!matched) {
        return {
          ok: false,
          error: 'No account found for this email. Please register first.',
        };
      }

      if (matched.password !== password) {
        return {
          ok: false,
          error: 'Incorrect password. Please try again.',
        };
      }

      const sessionUser = sanitizeUser(matched);
      await AsyncStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
      setUser(sessionUser);

      return { ok: true, user: sessionUser };
    } catch (err) {
      console.warn('[AuthContext] Login failed:', err);
      return { ok: false, error: 'Unable to log in right now. Please try again.' };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
    } catch (err) {
      console.warn('[AuthContext] Failed to clear session:', err);
    } finally {
      setUser(null);
    }
  }, []);

  const value = {
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    register,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Custom hook to access RescuePlay auth state and actions.
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return context;
}

export default AuthContext;

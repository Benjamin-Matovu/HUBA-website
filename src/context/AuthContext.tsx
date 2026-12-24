import React, { createContext, useContext, useState } from 'react';

export interface LogUser {
  name: string;
  email: string;
  createdAt: string;
}

interface AuthContextValue {
  user: LogUser | null;
  signUp: (name: string, email: string) => void;
  signIn: (email: string) => void;
  signOut: () => void;
}

const STORAGE_KEY = 'log_site_user_v1';

const AuthContext = createContext<AuthContextValue>({
  user: null,
  signUp: () => {},
  signIn: () => {},
  signOut: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<LogUser | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as LogUser) : null;
    } catch {
      return null;
    }
  });

  const persist = (next: LogUser | null) => {
    setUser(next);
    try {
      if (next) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  };

  const signUp = (name: string, email: string) => {
    persist({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      createdAt: new Date().toLocaleDateString(),
    });
  };

  const signIn = (email: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const inferredName = cleanEmail.split('@')[0] || 'HUBA Member';
    const prettyName = inferredName.charAt(0).toUpperCase() + inferredName.slice(1);
    persist({
      name: prettyName,
      email: cleanEmail,
      createdAt: new Date().toLocaleDateString(),
    });
  };

  const signOut = () => persist(null);

  return (
    <AuthContext.Provider value={{ user, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

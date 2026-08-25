"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { AuthUser, DEMO_USERS } from "@/data/schoolData";

interface AuthContextType {
  user: AuthUser | null;
  role: "parent" | "teacher" | "admin" | "student" | null;
  isAuthenticated: boolean;
  login: (role: "parent" | "teacher" | "admin" | "student", email?: string, password?: string) => boolean;
  quickDemoLogin: (role: "parent" | "teacher" | "admin" | "student") => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedUser = localStorage.getItem("nps_auth_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem("nps_auth_user");
      }
    }
  }, []);

  const quickDemoLogin = (role: "parent" | "teacher" | "admin" | "student") => {
    const demoUser = DEMO_USERS[role];
    if (demoUser) {
      setUser(demoUser);
      localStorage.setItem("nps_auth_user", JSON.stringify(demoUser));
    }
  };

  const login = (role: "parent" | "teacher" | "admin" | "student", email?: string, password?: string) => {
    // For prototype/demo, if credentials provided or empty, log in the matching role user
    const matchedUser = DEMO_USERS[role];
    if (matchedUser) {
      const customUser: AuthUser = {
        ...matchedUser,
        email: email || matchedUser.email,
      };
      setUser(customUser);
      localStorage.setItem("nps_auth_user", JSON.stringify(customUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("nps_auth_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user ? user.role : null,
        isAuthenticated: !!user,
        login,
        quickDemoLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

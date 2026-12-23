"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

export interface AuthUser {
  username: string;
  role: string;
  fullName: string;
  source?: string;
}

export interface DkhpSyncedData {
  source: string;
  greeting: string;
  currentUrl: string;
  menuLinks: Array<{ label: string; href: string }>;
  studentProfile: {
    msv?: string;
    hoTen?: string;
    lop?: string;
    ngaySinh?: string;
    noiSinh?: string;
    loaiDaoTao?: string;
    bacDaoTao?: string;
    nganh?: string;
  } | null;
}

interface AuthContextValue {
  user: AuthUser | null;
  dkhpData: DkhpSyncedData | null;
  token: string | null;
  loading: boolean;
  login: (username: string, password: string, role?: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const TOKEN_KEY = "itc_platform_token";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [dkhpData, setDkhpData] = useState<DkhpSyncedData | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;
    if (!saved) {
      setLoading(false);
      return;
    }
    apiFetch<{ user: AuthUser; dkhpData: DkhpSyncedData | null }>("/api/dkhp/session", {
      headers: { Authorization: `Bearer ${saved}` }
    })
      .then((res) => {
        setToken(saved);
        setUser(res.user);
        setDkhpData(res.dkhpData);
      })
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(username: string, password: string, role?: string) {
    const res = await apiFetch<{ accessToken: string; user: AuthUser; dkhpData: DkhpSyncedData }>("/api/dkhp/login", {
      method: "POST",
      body: JSON.stringify({ username, password, role })
    });
    localStorage.setItem(TOKEN_KEY, res.accessToken);
    setToken(res.accessToken);
    setUser(res.user);
    setDkhpData(res.dkhpData);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
    setDkhpData(null);
  }

  return (
    <AuthContext.Provider value={{ user, dkhpData, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

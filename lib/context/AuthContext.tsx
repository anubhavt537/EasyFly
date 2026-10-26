"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  company?: string;
  role?: string;
  avatar?: string;
  phone?: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  modalMode: "login" | "register";
  authPromptReason: string;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: { name: string; email: string; password: string; company?: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  openAuthModal: (mode?: "login" | "register", reason?: string, onSuccess?: () => void) => void;
  closeAuthModal: () => void;
  requireAuth: (callback: () => void, reason?: string) => void;
}

const STORAGE_KEY = "easyfly_client_auth_user";

// Default pre-configured mock client account for fast one-click demo
export const DEMO_USER: User = {
  id: "EF-USR-8021",
  name: "Anubhav Thakur",
  email: "anubhav.thakur@easyfly.com",
  company: "Apex Global Supply",
  role: "Verified Freight Shipper",
  phone: "+1 (555) 349-8812",
  createdAt: "2024-03-15",
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"login" | "register">("login");
  const [authPromptReason, setAuthPromptReason] = useState("");
  const [pendingSuccessCallback, setPendingSuccessCallback] = useState<(() => void) | null>(null);

  // Restore user session on client mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(STORAGE_KEY);
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch {
      // LocalStorage access safely ignored
    } finally {
      setIsLoading(false);
    }
  }, []);

  const openAuthModal = (
    mode: "login" | "register" = "login",
    reason: string = "",
    onSuccess?: () => void
  ) => {
    setModalMode(mode);
    setAuthPromptReason(reason);
    if (onSuccess) {
      setPendingSuccessCallback(() => onSuccess);
    } else {
      setPendingSuccessCallback(null);
    }
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    setAuthPromptReason("");
    setPendingSuccessCallback(null);
  };

  const requireAuth = (callback: () => void, reason: string = "Sign in to continue") => {
    if (user) {
      callback();
    } else {
      openAuthModal("login", reason, callback);
    }
  };

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Artificial slight delay for realistic UX
    await new Promise((resolve) => setTimeout(resolve, 400));

    if (!email || !email.includes("@")) {
      return { success: false, error: "Please enter a valid email address." };
    }
    if (!password || password.length < 4) {
      return { success: false, error: "Password must be at least 4 characters." };
    }

    // Check if logging in as demo user or custom user
    let loggedUser: User;
    if (email.toLowerCase() === DEMO_USER.email.toLowerCase()) {
      loggedUser = DEMO_USER;
    } else {
      const existingName = email.split("@")[0].replace(/[._-]/g, " ");
      const formattedName = existingName
        .split(" ")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");

      loggedUser = {
        id: `EF-USR-${Math.floor(1000 + Math.random() * 9000)}`,
        name: formattedName || "Logistics Partner",
        email: email.trim().toLowerCase(),
        company: "Commercial Cargo Client",
        role: "Active Freight Client",
        phone: "+1 (800) 555-0199",
        createdAt: new Date().toISOString().split("T")[0],
      };
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser));
    } catch {
      // ignore
    }

    setUser(loggedUser);
    setIsAuthModalOpen(false);

    // If an action was blocked awaiting auth, execute it
    if (pendingSuccessCallback) {
      setTimeout(() => {
        pendingSuccessCallback();
        setPendingSuccessCallback(null);
      }, 100);
    }

    return { success: true };
  };

  const register = async (data: {
    name: string;
    email: string;
    password: string;
    company?: string;
  }): Promise<{ success: boolean; error?: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 450));

    if (!data.name || data.name.trim().length < 2) {
      return { success: false, error: "Please enter your full name." };
    }
    if (!data.email || !data.email.includes("@")) {
      return { success: false, error: "Please provide a valid business email." };
    }
    if (!data.password || data.password.length < 6) {
      return { success: false, error: "Password must be at least 6 characters." };
    }

    const newUser: User = {
      id: `EF-USR-${Math.floor(1000 + Math.random() * 9000)}`,
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      company: data.company?.trim() || "Independent Shipper",
      role: "Verified Freight Client",
      phone: "+1 (800) 555-0199",
      createdAt: new Date().toISOString().split("T")[0],
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    } catch {
      // ignore
    }

    setUser(newUser);
    setIsAuthModalOpen(false);

    if (pendingSuccessCallback) {
      setTimeout(() => {
        pendingSuccessCallback();
        setPendingSuccessCallback(null);
      }, 100);
    }

    return { success: true };
  };

  const logout = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthModalOpen,
        modalMode,
        authPromptReason,
        login,
        register,
        logout,
        openAuthModal,
        closeAuthModal,
        requireAuth,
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

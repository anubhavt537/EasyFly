"use client";

import React from "react";
import { AuthProvider } from "@/lib/context/AuthContext";
import { AuthModal } from "@/components/auth/AuthModal";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      {children}
      <AuthModal />
    </AuthProvider>
  );
}

"use client";

import React from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { AppContextProvider } from "@/frontend/context/AppContext";
import { getQueryClient } from "@/frontend/lib/queryClient";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <AppContextProvider>
        {children}
        <Toaster
          theme="dark"
          richColors
          position="top-right"
          toastOptions={{
            style: {
              background: "rgba(15, 23, 42, 0.92)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              color: "#f8fafc",
              borderRadius: "14px",
              padding: "14px 16px",
              fontSize: "13px",
              fontWeight: 500,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.5)",
            },
          }}
        />
      </AppContextProvider>
    </QueryClientProvider>
  );
}

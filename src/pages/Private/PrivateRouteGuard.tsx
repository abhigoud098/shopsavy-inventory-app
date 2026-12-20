"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMeQuery } from "@/frontend/lib/query/useAuth";

export function PrivateRouteGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { data, isLoading, isError } = useMeQuery();

  useEffect(() => {
    if (!isLoading && (isError || !data?.success)) {
      router.replace("/login");
    }
  }, [isLoading, isError, data, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="h-10 w-10 rounded-full border-4 border-indigo-500/30 border-t-indigo-400 animate-spin" />
      </div>
    );
  }

  if (!data?.success) return null;
  return <>{children}</>;
}

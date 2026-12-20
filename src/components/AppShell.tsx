"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import NavBar from "@/components/Navbar/NavBar";
import SideMenu from "@/components/SideMenu/sideMenu";
import MobileNav from "@/components/MobileNav/MobileNav";
import TopProgressBar from "@/components/TopProgressBar";
import ShopSavyLoader from "@/components/ShopSavyLoader";
import { PrivateRouteGuard } from "@/frontend/pages";
import getRetailStore from "@/lib/store";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("shopsavy_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);

    const store = getRetailStore();
    setHydrated(store.hydrated);
    const unsub = store.subscribe(() => {
      setHydrated(store.hydrated);
    });
    return unsub;
  }, []);

  const isAuthOrLanding =
    pathname === "/welcome" ||
    pathname === "/login" ||
    pathname === "/signup" ||
    pathname === "/forgot-password" ||
    pathname === "/swagger";

  if (isAuthOrLanding) {
    return (
      <>
        <TopProgressBar />
        {children}
      </>
    );
  }

  return (
    <PrivateRouteGuard>
      <TopProgressBar />
      <NavBar />
      <main className="app-shell-main">
        <SideMenu />
        <div className="page-container">
          {hydrated ? children : <ShopSavyLoader label="Loading ShopSavy..." />}
        </div>
      </main>
      <MobileNav />
    </PrivateRouteGuard>
  );
}

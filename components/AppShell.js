// components/AppShell.js - Dynamic Layout Shell for ShopSavy Retail OS
"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import NavBar from "@/components/Navbar/NavBar";
import SideMenu from "@/components/SideMenu/sideMenu";
import MobileNav from "@/components/MobileNav/MobileNav";
import TopProgressBar from "@/components/TopProgressBar";

export default function AppShell({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    const savedTheme = localStorage.getItem("shopsavy_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const isAuthOrLanding =
    pathname === "/welcome" ||
    pathname === "/login" ||
    pathname === "/signup";

  if (isAuthOrLanding) {
    return (
      <>
        <TopProgressBar />
        {children}
      </>
    );
  }

  return (
    <>
      <TopProgressBar />
      <NavBar />
      <main className="app-shell-main">
        <SideMenu />
        <div className="page-container">{children}</div>
      </main>
      <MobileNav />
    </>
  );
}

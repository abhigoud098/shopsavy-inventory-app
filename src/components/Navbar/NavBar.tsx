// components/Navbar/NavBar.js
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";
import QuickSearchModal from "@/components/QuickSearchModal";
import BarcodeScannerModal from "@/components/BarcodeScannerModal";
import { useMeQuery, useLogoutMutation } from "@/frontend/lib/query/useAuth";
import styles from "./navbar.module.css";

export default function NavBar() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: meData } = useMeQuery();
  const logoutMutation = useLogoutMutation();
  const authUser = meData?.user;
  const [storeState, setStoreState] = useState(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [storeDropdownOpen, setStoreDropdownOpen] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    // Initialize Theme
    const savedTheme = localStorage.getItem("shopsavy_theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);

    const store = getRetailStore();
    setStoreState(store.getState());

    const unsubscribe = store.subscribe((newState) => {
      setStoreState({ ...newState });
    });

    // Close any open dropdown on outside click
    const handleClickOutside = (e) => {
      if (!e.target.closest(`.${styles.storeSelectorWrapper}`)) {
        setStoreDropdownOpen(false);
      }
      if (!e.target.closest(`.${styles.alertWrapper}`)) {
        setAlertsOpen(false);
      }
      if (!e.target.closest(`.${styles.roleWrapper}`)) {
        setRoleDropdownOpen(false);
      }
    };

    // Keyboard Shortcuts & Escape to close
    const handleKeyDown = (e) => {
      // Escape closes all dropdowns & modals
      if (e.key === "Escape") {
        setStoreDropdownOpen(false);
        setAlertsOpen(false);
        setRoleDropdownOpen(false);
        setSearchModalOpen(false);
        setScannerOpen(false);
      }
      // Ctrl+K or / opens Search
      if ((e.ctrlKey && e.key === "k") || (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA")) {
        e.preventDefault();
        setSearchModalOpen(true);
      }
      // F2 opens POS
      if (e.key === "F2") {
        e.preventDefault();
        router.push("/pos");
      }
    };

    document.addEventListener("click", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      unsubscribe();
      document.removeEventListener("click", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [router]);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("shopsavy_theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  if (!storeState) return null;

  const store = getRetailStore();
  const currentStaff = store.getCurrentStaff();
  const settings = storeState.settings;
  const currentStore =
    settings.stores?.find((s) => s.id === settings.activeStoreId) ||
    settings.stores?.[0];

  // Low stock products
  const lowStockProducts = storeState.products.filter(
    (p) => p.stock <= (p.minStock || 10)
  );

  const handleRoleSelect = (staffId) => {
    store.setCurrentStaff(staffId);
    setRoleDropdownOpen(false);
  };

  const handleStoreSelect = (storeId) => {
    store.setActiveStore(storeId);
    setStoreDropdownOpen(false);
  };

  return (
    <>
      <header className={styles.navbar}>
        {/* Brand & Store Selector */}
        <div className={styles.navLeft}>
          <Link href="/" className={styles.logoLink}>
            <div className={styles.logoBadge}>
              <svg viewBox="0 0 64 64" width="22" height="22">
                <path d="M26 21 C26 15, 38 15, 38 21" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M19 23 L45 23 L42 49 C41.8 51, 40 52, 38 52 L26 52 C24 52, 22.2 51, 22 49 Z" fill="#FFFFFF" />
                <path d="M34 27 L27 37 L33 37 L30 47 L38 35 L32 35 Z" fill="#4F46E5" />
              </svg>
            </div>
            <div className={styles.logoText}>
              <span className={styles.appName}>ShopSavy</span>
              <span className={styles.appSub}>Retail OS</span>
            </div>
          </Link>
        </div>

        {/* Global Fast Search Bar (Ctrl+K) */}
        <div className={styles.navCenter}>
          <button
            className={styles.globalSearchBtn}
            onClick={() => setSearchModalOpen(true)}
          >
            <Icons.Search size={16} color="#64748B" />
            <span className={styles.searchPlaceholder}>
              Search products, bills, customers, suppliers...
            </span>
            <span className={styles.kbdKey}>Ctrl K</span>
          </button>
        </div>

        {/* Quick Actions & Role Switcher */}
        <div className={styles.navRight}>
          {/* Quick POS Launch Button */}
          <Link
            href="/pos"
            className={`${styles.posQuickBtn} ${pathname === "/pos" ? styles.posActive : ""
              }`}
          >
            <Icons.POS size={16} />
            <span>POS (F2)</span>
          </Link>

          {/* Dark / Light Theme Toggle */}
          <button
            className={styles.iconBtn}
            onClick={toggleTheme}
            title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
            aria-label="Toggle Theme"
          >
            {theme === "light" ? (
              <Icons.Moon size={18} color="#475569" />
            ) : (
              <Icons.Sun size={18} color="#FBBF24" />
            )}
          </button>

          {/* Barcode Scanner Button */}
          <button
            className={styles.iconBtn}
            onClick={() => setScannerOpen(true)}
            title="Scan Barcode / Camera"
          >
            <Icons.Camera size={18} color="#475569" />
          </button>

          {/* Low Stock Alerts Bell */}
          <div className={styles.alertWrapper}>
            <button
              className={styles.iconBtn}
              onClick={() => {
                setAlertsOpen(!alertsOpen);
                setRoleDropdownOpen(false);
                setStoreDropdownOpen(false);
              }}
              title="Stock Alerts"
            >
              <Icons.AlertTriangle size={18} color={lowStockProducts.length > 0 ? "#F59E0B" : "#64748B"} />
              {lowStockProducts.length > 0 && (
                <span className={styles.alertBadge}>{lowStockProducts.length}</span>
              )}
            </button>

            {alertsOpen && (
              <div className={styles.alertsDropdown}>
                <div className={styles.alertsHeader}>
                  <span>Stock Alerts ({lowStockProducts.length})</span>
                  <Link href="/inventory/stock-count" onClick={() => setAlertsOpen(false)} className={styles.linkSmall}>
                    Reconcile
                  </Link>
                </div>
                <div className={styles.alertsList}>
                  {lowStockProducts.length === 0 ? (
                    <div className={styles.emptyAlert}>All products adequately stocked!</div>
                  ) : (
                    lowStockProducts.map((p) => (
                      <div key={p.id} className={styles.alertItem}>
                        <div className={styles.alertDot}>🔴</div>
                        <div className={styles.alertInfo}>
                          <div className={styles.alertProdName}>{p.name}</div>
                          <div className={styles.alertProdStock}>
                            Only <strong>{p.stock} left</strong> (Min: {p.minStock})
                          </div>
                        </div>
                        <Link
                          href="/purchasing/orders"
                          onClick={() => setAlertsOpen(false)}
                          className={styles.restockBtn}
                        >
                          PO
                        </Link>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile & Role Switcher */}
          <div className={styles.roleWrapper}>
            <button
              className={styles.userProfileBtn}
              onClick={() => {
                setRoleDropdownOpen(!roleDropdownOpen);
                setStoreDropdownOpen(false);
                setAlertsOpen(false);
              }}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                {(authUser?.name || authUser?.fullName || authUser?.email || currentStaff?.name || "A").charAt(0).toUpperCase()}
              </span>
              <div className={styles.userMeta}>
                <span className={styles.userName}>
                  {(authUser?.name || authUser?.fullName || authUser?.email?.split("@")[0] || currentStaff?.name || "Admin").split(" ")[0]}
                </span>
                <span className={styles.userRoleBadge}>
                  {authUser?.role || currentStaff?.role || "OWNER"}
                </span>
              </div>
              <span className={styles.arrowIcon}>▾</span>
            </button>

            {roleDropdownOpen && (
              <div
                className={styles.roleDropdown}
                style={{ minWidth: "260px", maxWidth: "300px" }}
              >
                <div className={styles.dropdownHeader}>Signed In Account</div>
                <div className={styles.roleItem}>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white shrink-0">
                    {(authUser?.name || authUser?.fullName || authUser?.email || currentStaff?.name || "A").charAt(0).toUpperCase()}
                  </span>
                  <div className={`${styles.roleItemMeta} min-w-0 flex-1`}>
                    <span className={`${styles.roleItemName} truncate block`}>
                      {authUser?.name || authUser?.fullName || currentStaff?.name || authUser?.email?.split("@")[0] || "Admin"}
                    </span>
                    <span
                      className={`${styles.roleItemTag} truncate block`}
                      title={authUser?.email || authUser?.role || "OWNER"}
                    >
                      {authUser?.email || currentStaff?.email || authUser?.role || "OWNER"}
                    </span>
                  </div>
                </div>
                <div className={styles.roleFooter}>
                  <Link href="/manage/staff" onClick={() => setRoleDropdownOpen(false)} className={styles.staffLink}>
                    Manage Staff & Permissions →
                  </Link>
                  <button
                    type="button"
                    onClick={async () => {
                      await logoutMutation.mutateAsync();
                      setRoleDropdownOpen(false);
                      router.push("/login");
                      router.refresh();
                    }}
                    className="mt-2 w-full rounded-md bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Global Modals */}
      {searchModalOpen && (
        <QuickSearchModal
          products={storeState.products}
          sales={storeState.sales}
          customers={storeState.customers}
          suppliers={storeState.suppliers}
          onClose={() => setSearchModalOpen(false)}
        />
      )}

      {scannerOpen && (
        <BarcodeScannerModal
          onScan={(code) => {
            router.push(`/pos?scan=${encodeURIComponent(code)}`);
          }}
          onClose={() => setScannerOpen(false)}
        />
      )}
    </>
  );
}

// components/Navbar/NavBar.js
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";
import QuickSearchModal from "@/components/QuickSearchModal";
import BarcodeScannerModal from "@/components/BarcodeScannerModal";
import styles from "./navbar.module.css";

export default function NavBar() {
  const router = useRouter();
  const pathname = usePathname();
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

          {/* Store Location Switcher */}
          <div className={styles.storeSelectorWrapper}>
            <button
              className={styles.storeButton}
              onClick={() => {
                setStoreDropdownOpen(!storeDropdownOpen);
                setRoleDropdownOpen(false);
                setAlertsOpen(false);
              }}
            >
              <span className={styles.storeIndicator}>●</span>
              <span className={styles.storeName}>{currentStore?.name || "Main Store"}</span>
              <span className={styles.arrowIcon}>▾</span>
            </button>

            {storeDropdownOpen && (
              <div className={styles.dropdownMenu}>
                <div className={styles.dropdownHeader}>Switch Store / Location</div>
                {settings.stores?.map((s) => (
                  <button
                    key={s.id}
                    className={`${styles.dropdownItem} ${
                      s.id === settings.activeStoreId ? styles.activeItem : ""
                    }`}
                    onClick={() => handleStoreSelect(s.id)}
                  >
                    <div className={styles.itemTitle}>{s.name}</div>
                    <span className={styles.itemBadge}>{s.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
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
            className={`${styles.posQuickBtn} ${
              pathname === "/pos" ? styles.posActive : ""
            }`}
          >
            <Icons.POS size={16} />
            <span>POS (F2)</span>
          </Link>

          {/* Sound Toggle */}
          <button
            className={styles.iconBtn}
            onClick={() => store.toggleSound()}
            title={storeState.soundEnabled ? "Audio On" : "Audio Muted"}
          >
            {storeState.soundEnabled ? (
              <Icons.Volume2 size={18} color="currentColor" />
            ) : (
              <Icons.VolumeX size={18} color="#94A3B8" />
            )}
          </button>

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
              <span className={styles.userAvatar}>{currentStaff?.avatar || "👤"}</span>
              <div className={styles.userMeta}>
                <span className={styles.userName}>{currentStaff?.name?.split(" ")[0]}</span>
                <span className={styles.userRoleBadge}>{currentStaff?.role}</span>
              </div>
              <span className={styles.arrowIcon}>▾</span>
            </button>

            {roleDropdownOpen && (
              <div className={styles.roleDropdown}>
                <div className={styles.dropdownHeader}>Switch Active Role (RBAC Demo)</div>
                {storeState.staff.map((s) => (
                  <button
                    key={s.id}
                    className={`${styles.roleItem} ${
                      s.id === storeState.currentStaffId ? styles.activeRoleItem : ""
                    }`}
                    onClick={() => handleRoleSelect(s.id)}
                  >
                    <span className={styles.roleAvatar}>{s.avatar}</span>
                    <div className={styles.roleItemMeta}>
                      <span className={styles.roleItemName}>{s.name}</span>
                      <span className={styles.roleItemTag}>{s.role}</span>
                    </div>
                  </button>
                ))}
                <div className={styles.roleFooter}>
                  <Link href="/manage/staff" onClick={() => setRoleDropdownOpen(false)} className={styles.staffLink}>
                    Manage Staff & Permissions →
                  </Link>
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

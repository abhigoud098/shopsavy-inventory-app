// components/SideMenu/sideMenu.js
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icons from "@/components/Icons";
import getRetailStore from "@/lib/store";
import { useMeQuery } from "@/frontend/lib/query/useAuth";
import { canAccessRoute } from "@/frontend/constants/roles.constants";
import styles from "./sidemenu.module.css";

export default function SideMenu() {
  const pathname = usePathname();
  const { data: meData } = useMeQuery();
  const userRole = meData?.user?.role || "OWNER";
  const [storeState, setStoreState] = useState(null);

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());
    const unsub = store.subscribe((st) => setStoreState({ ...st }));
    return unsub;
  }, []);

  const lowStockCount =
    storeState?.products?.filter((p) => p.stock <= (p.minStock || 10))?.length || 0;

  const navSections = [
    {
      title: "OVERVIEW",
      items: [
        { href: "/", label: "Dashboard", icon: <Icons.Dashboard size={18} /> },
      ],
    },
    {
      title: "SELL",
      items: [
        {
          href: "/pos",
          label: "POS Billing",
          icon: <Icons.POS size={18} />,
          badge: "F2",
          badgeType: "hotkey",
        },
        { href: "/sales", label: "Sales & Invoices", icon: <Icons.FileText size={18} /> },
        { href: "/customers", label: "Customers & Udhar", icon: <Icons.Users size={18} /> },
      ],
    },
    {
      title: "INVENTORY",
      items: [
        { href: "/products", label: "Products & Stock", icon: <Icons.Package size={18} /> },
        {
          href: "/inventory/ledger",
          label: "Stock Ledger",
          icon: <Icons.Layers size={18} />,
        },
        {
          href: "/inventory/stock-count",
          label: "Stock Counts",
          icon: <Icons.ArrowDownUp size={18} />,
          badge: lowStockCount > 0 ? `${lowStockCount}` : null,
          badgeType: "warning",
        },
        {
          href: "/inventory/batches",
          label: "Batches & Expiry",
          icon: <Icons.Clock size={18} />,
        },
        {
          href: "/inventory/transfers",
          label: "Store Transfers",
          icon: <Icons.Truck size={18} />,
        },
      ],
    },
    {
      title: "PURCHASING",
      items: [
        { href: "/purchasing/suppliers", label: "Suppliers", icon: <Icons.Store size={18} /> },
        { href: "/purchasing/orders", label: "Purchase Orders", icon: <Icons.ShoppingCart size={18} /> },
      ],
    },
    {
      title: "FINANCE",
      items: [
        { href: "/finance/expenses", label: "Expenses", icon: <Icons.DollarSign size={18} /> },
        { href: "/finance/reports", label: "Business Reports", icon: <Icons.TrendingUp size={18} /> },
      ],
    },
    {
      title: "MANAGE",
      items: [
        { href: "/manage/staff", label: "Staff & Permissions", icon: <Icons.ShieldCheck size={18} /> },
        { href: "/manage/activity", label: "Activity Audit Log", icon: <Icons.Clock size={18} /> },
        { href: "/manage/settings", label: "Settings", icon: <Icons.Settings size={18} /> },
      ],
    },
    {
      title: "SUPPORT",
      items: [
        { href: "/guide", label: "Guide & Shortcuts", icon: <Icons.Sparkles size={18} /> },
        { href: "/report", label: "Help & Support", icon: <Icons.HelpCircle size={18} /> },
      ],
    },
  ];

  const visibleSections = navSections
    .map((sec) => ({
      ...sec,
      items: sec.items.filter((item) => canAccessRoute(userRole, item.href)),
    }))
    .filter((sec) => sec.items.length > 0);

  return (
    <aside className={styles.sideMenu}>
      <div className={styles.navScrollArea}>
        {visibleSections.map((section, idx) => (
          <div key={idx} className={styles.sectionBlock}>
            <div className={styles.sectionHeader}>{section.title}</div>
            <ul className={styles.navList}>
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`${styles.navLink} ${
                        isActive ? styles.activeLink : ""
                      }`}
                    >
                      <span className={styles.linkIcon}>{item.icon}</span>
                      <span className={styles.linkLabel}>{item.label}</span>
                      {item.badge && (
                        <span
                          className={`${styles.badge} ${
                            item.badgeType === "warning"
                              ? styles.badgeWarning
                              : styles.badgeHotkey
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.sideFooter}>
        <div className={styles.footerStoreInfo}>
          <div className={styles.footerOnlineDot}></div>
          <div className={styles.footerText}>
            <span className={styles.footerStoreTitle}>
              {storeState?.settings?.shopName || "ShopSavy"}
            </span>
            <span className={styles.footerVersion}>v2.0 • Local/Cloud Sync</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

// app/layout.js
import "./globals.css";
import AppShell from "@/components/AppShell";
import { AppProvider } from "@/frontend/provider/AppProvider";

export const metadata = {
  title: "ShopSavy Retail OS - Point of Sale & Retail Inventory Platform",
  description:
    "Production-grade retail operating system for shops: Sales, POS, Stock Ledger, Purchases, Suppliers, Customers & Udhar, Reports, and Permissions.",
  icons: {
    icon: [
      { url: "/svg/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.svg",
    shortcut: "/svg/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/svg/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-icon.svg" />
      </head>
      <body>
        <AppProvider>
          <AppShell>{children}</AppShell>
        </AppProvider>
      </body>
    </html>
  );
}

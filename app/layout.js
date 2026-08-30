// app/layout.js
import "./globals.css";
import AppShell from "@/components/AppShell";

export const metadata = {
  title: "ShopSavy Retail OS - Point of Sale & Retail Inventory Platform",
  description:
    "Production-grade retail operating system for shops: Sales, POS, Stock Ledger, Purchases, Suppliers, Customers & Udhar, Reports, and Permissions.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-icon.svg" />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

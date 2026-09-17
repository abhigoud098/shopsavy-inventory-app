# 🛍️ ShopSavy Retail Operating System

> **ShopSavy is a modern, high-performance inventory and point-of-sale platform for small and medium retailers to manage sales, stock, purchases, suppliers, customers, Udhar ledgers, and business performance from one unified place.**

---

## 🏛️ Architecture Overview

```
                         ShopSavy Retail OS
                                 │
         ┌───────────────────────┼───────────────────────┐
         │                       │                       │
        SELL                   STOCK                    BUY
         │                       │                       │
      ├── POS Checkout        ├── Products            ├── Suppliers
      ├── Sales & Invoices    ├── Variants            ├── Purchase Orders
      ├── Customers           ├── Stock Ledger        ├── Goods Receiving
      └── Udhar Ledger        ├── Stock Counts        └── Supplier Ledger
                              ├── Batches & Expiry
                              └── Store Transfers
                                 │
         ┌───────────────────────┴───────────────────────┐
         │                                               │
      FINANCE                                         MANAGE
         │                                               │
      ├── Expenses Tracker                            ├── Staff & Roles (RBAC)
      ├── Profit & Loss (P&L)                         ├── Activity Audit Log
      ├── GST / Tax Summary                           ├── Barcode Label Sheets
      └── Inventory Valuation                         └── Store & POS Settings
```

---

## ⚡ Core Retail Modules

### 1. ⚡ High-Speed POS & Checkout Terminal
- **Split-Second Billing**: Search items by typing, barcode scan, or category chips.
- **Physical & Camera Barcode Scanner**: Works seamlessly with USB/Bluetooth barcode guns as well as device cameras.
- **Tender Options**: Cash (with auto change calculations), UPI (with dynamic QR code generation), Card, and Customer Udhar (Credit).
- **Thermal Slip Printing**: Formatted for 80mm & 58mm POS thermal receipt printers with one-click print and direct WhatsApp receipt sharing.
- **Cart Parking**: Park and hold customer sales to serve rush-hour queues without losing progress.

### 2. 📦 Product & Variant Management
- **Deep Product Schema**: SKU, Barcode (EAN-13/Code128), Category, Brand, Cost Price, Selling Price, MRP, GST Tax %, Minimum Stock, Reorder Quantity, Units (`pcs`, `kg`, `gm`, `L`, `ml`, `box`), and Shelf Location.
- **Variant Support**: Multi-attribute matrix for clothing, electronics, and footwear (e.g. Size `S, M, L` & Color `Black, White`).
- **Barcode Generator**: Auto-generate barcodes and print adhesive sticker label sheets.
- **CSV Data Sync**: One-click bulk export and import.

### 3. 📜 Stock Movement Audit Ledger & Reconciliations
- **Immutable Ledger**: Every stock change is recorded as an audit event (`SALE`, `PURCHASE`, `DAMAGE`, `LOSS`, `RETURN`, `STOCK_COUNT`, `TRANSFER`).
- **Physical Stock Counts**: Audit shelf stock vs system count, record discrepancy reasons (Damaged, Missing/Theft, Counting correction), and apply atomic adjustments.
- **Batch & Expiry Date Tracking**: Perishable item management with 7-day advance expiry warnings and stock write-offs.
- **Multi-Location Transfers**: Transfer stock between main store branches and central godowns/warehouses.

### 4. 🚚 Suppliers & Purchase Orders
- **Procurement Cycle**: `Draft` $\to$ `Ordered` $\to$ `Partially Received` $\to$ `Received`.
- **Goods Receiving**: Inspect delivered quantities; receiving automatically increments inventory and logs `PURCHASE` ledger movements.
- **Supplier Ledger**: Track credit terms (Net 15/30) and record payments against outstanding balances.

### 5. 👥 Customers & Udhar (Credit) Ledger
- **Udhar Management**: Track customer credit purchases, outstanding balances, and credit limits.
- **1-Click WhatsApp Reminders**: Direct WhatsApp payment reminder messages formatted with balance dues and store UPI ID.
- **Account Statements**: Full debit/credit ledger statement for every customer.

### 6. 📊 Finance, Expenses & Business Intelligence
- **Operating Expenses**: Track Rent, Salaries, Electricity, Freight, and Packaging.
- **Profit & Loss Statement**: Real-time Gross Profit ($Sales - COGS$) and Net Operating Profit ($Gross Profit - Expenses$).
- **Inventory Valuation**: Asset valuation at cost vs expected retail yield.
- **GST / Tax Sheets**: Output CGST/SGST collected for quarterly tax filings.

### 7. 🔐 Role-Based Access Control (RBAC) & Audit Logs
- **Roles**: `OWNER`, `MANAGER`, `CASHIER`, `INVENTORY_MANAGER`, `ACCOUNTANT`.
- **Cashier Privacy Safeguard**: Cashiers can process sales but cannot see cost prices or gross profit margins.
- **Activity Audit Log**: Live chronological timeline of all price edits, adjustments, and refunds.

---

## ⌨️ POS Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `F2` | Quick Launch POS Checkout Terminal |
| `Ctrl + K` or `/` | Global Universal Search across Products, Bills, & Customers |
| `Esc` | Close any active modal or search dialog |
| `Enter` | Add scanned item to cart |
| `Ctrl + P` | Print Thermal Receipt Slip |

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## 📞 Support & Inquiries
- **Developer**: Abhishek Goud
- **Email**: abhigoud198484@gmail.com
- **Demo**: [ShopSavy Live](https://stocksavy.vercel.app/)

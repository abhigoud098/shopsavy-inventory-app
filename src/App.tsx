import { Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "@/frontend/provider/AppProvider";
import AppShell from "@/components/AppShell";
import { NotFoundPage } from "@/components/NotFoundPage";
import DashboardPage from "../app/page";
import LoginPage from "../app/login/page";
import SignupPage from "../app/signup/page";
import ForgotPasswordPage from "../app/forgot-password/page";
import WelcomePage from "../app/welcome/page";
import GuidePage from "../app/guide/page";
import PosPage from "../app/pos/page";
import SalesPage from "../app/sales/page";
import CustomersPage from "../app/customers/page";
import ProductsPage from "../app/products/page";
import ReportPage from "../app/report/page";
import BatchesPage from "../app/inventory/batches/page";
import LedgerPage from "../app/inventory/ledger/page";
import StockCountPage from "../app/inventory/stock-count/page";
import TransfersPage from "../app/inventory/transfers/page";
import PurchaseOrdersPage from "../app/purchasing/orders/page";
import SuppliersPage from "../app/purchasing/suppliers/page";
import ExpensesPage from "../app/finance/expenses/page";
import FinanceReportsPage from "../app/finance/reports/page";
import ActivityPage from "../app/manage/activity/page";
import SettingsPage from "../app/manage/settings/page";
import StaffPage from "../app/manage/staff/page";

export default function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/welcome" element={<WelcomePage />} />
        <Route path="/guide" element={<GuidePage />} />
        <Route path="/pos" element={<PosPage />} />
        <Route path="/sales" element={<SalesPage />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="/inventory/batches" element={<BatchesPage />} />
        <Route path="/inventory/ledger" element={<LedgerPage />} />
        <Route path="/inventory/stock-count" element={<StockCountPage />} />
        <Route path="/inventory/transfers" element={<TransfersPage />} />
        <Route path="/purchasing/orders" element={<PurchaseOrdersPage />} />
        <Route path="/purchasing/suppliers" element={<SuppliersPage />} />
        <Route path="/finance/expenses" element={<ExpensesPage />} />
        <Route path="/finance/reports" element={<FinanceReportsPage />} />
        <Route path="/manage/activity" element={<ActivityPage />} />
        <Route path="/manage/settings" element={<SettingsPage />} />
        <Route path="/manage/staff" element={<StaffPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </AppShell>
    </AppProvider>
  );
}

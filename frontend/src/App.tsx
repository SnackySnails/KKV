import { Routes, Route } from "react-router-dom";
import "./App.css";
import AppShell from "./components/layout/AppShell";
import DashboardPage from "./features/dashboard/DashboardPage";
import ClientsPage from "./features/clients/ClientsPage";
import CalendarPage from "./features/calendar/CalendarPage";
import InvoicesPage from "./features/invoices/InvoicesPage";
import LoginPage from "./features/auth/LoginPage";
import RegisterPage from "./features/auth/RegisterPage";
import ProtectedRoute from "./features/auth/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<AppShell />}>
          <Route index element={<DashboardPage />} />
          <Route path="clients" element={<ClientsPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="invoices" element={<InvoicesPage />} />
        </Route>
      </Route>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  );
}
export default App;

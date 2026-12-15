import { Route } from "react-router-dom";
import "./App.css";
import AppShell from "./components/layout/AppShell";
import DashboardPage from "./features/dashboard/DashboardPage";
import ClientsPage from "./features/clients/ClientsPage";
import CalendarPage from "./features/calendar/CalendarPage";
import InvoicesPage from "./features/invoices/InvoicesPage";
import { Routes } from "react-router-dom";
import LoginPage from "./features/auth/LoginPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="clients" element={<ClientsPage />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="invoices" element={<InvoicesPage />} />
        <Route path="login" element={<LoginPage />} />
      </Route>
    </Routes>
  );
}

export default App;

import { Route } from "react-router-dom";
import "./App.css";
import AppShell from "./components/layout/AppShell";
import DashboardPage from "./pages/DashboardPage";
import ClientsPage from "./pages/ClientsPage";
import CalendarPage from "./pages/CalendarPage";
import InvoicesPage from "./pages/InvoicesPage";
import { Routes } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="clients" element={<ClientsPage />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="invoices" element={<InvoicesPage />} />
      </Route>
    </Routes>
  );
}

export default App;

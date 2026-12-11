import {
  House as HomeIcon,
  Users as CostumersIcon,
  Calendar as CalendarIcon,
  Receipt as ReceiptIcon,
} from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Sidebar({ className = "" }) {
  return (
    <>
      <nav className={className}>
        <div className="flex justify-center h-[64px] items-center text-lg font-bold text-purple-600">
          SAAS
        </div>
        <ul className="p-3">
          <li className="flex gap-3 rounded-lg items-center p-3 bg-indigo-200 text-indigo-800 active:bg-indigo-300 active:text-indigo-900">
            <NavLink to="/" >
              <HomeIcon /> <span>Áttekintés</span>
            </NavLink>
          </li>
          <li className="flex gap-3 rounded-lg items-center p-3">
            <NavLink to="/clients">
              <CostumersIcon /> <span>Ügyfelek</span>
            </NavLink>
          </li>
          <li className="flex gap-3 rounded-lg items-center p-3">
            <NavLink to="/calendar">
              <CalendarIcon /> <span>Naptár</span>
            </NavLink>
          </li>
          <li className="flex gap-3 rounded-lg items-center p-3">
            <NavLink to="/invoices">
              <ReceiptIcon /> <span>Számlák</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
}

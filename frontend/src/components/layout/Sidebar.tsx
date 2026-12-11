import {
  House as HomeIcon,
  Users as CostumersIcon,
  Calendar as CalendarIcon,
  Receipt as ReceiptIcon,
} from "lucide-react";
import { NavLink } from "react-router-dom";



export default function Sidebar({ className = "" }) {
  const navItems = [
    { name: "Áttekintés", path: "/", icon: HomeIcon },
    { name: "Ügyfelek", path: "/clients", icon: CostumersIcon },
    { name: "Naptár", path: "/calendar", icon: CalendarIcon },
    { name: "Számlák", path: "/invoices", icon: ReceiptIcon },
  ];

  return (
    <>
      <nav className={className}>
        <div className="flex justify-center h-[64px] items-center text-lg font-bold text-purple-600">
          SAAS
        </div>
        <ul className="p-3">
          {navItems.map((item) => (
            <li className="rounded-lg items-center mt-2" key={item.path}>
              <NavLink to={item.path} className={({ isActive }) => `flex gap-3 p-3 rounded-md ${isActive ? "bg-indigo-200 text-indigo-800" : "text-gray-700 hover:bg-gray-200"}`}>
                <item.icon /> <span>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

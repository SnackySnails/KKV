import {
  House as HomeIcon,
  Users as CustomersIcon,
  Calendar as CalendarIcon,
  Receipt as ReceiptIcon,
  LogIn as LoginIcon,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";

export default function Sidebar({
  className = "",
  isMobile,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}: {
  className?: string;
  isMobile?: boolean;
  isMobileMenuOpen?: boolean;
  setIsMobileMenuOpen?: (value: boolean) => void;
}) {
  const navItems = [
    { name: "Áttekintés", path: "/", icon: HomeIcon },
    { name: "Ügyfelek", path: "/clients", icon: CustomersIcon },
    { name: "Naptár", path: "/calendar", icon: CalendarIcon },
    { name: "Számlák", path: "/invoices", icon: ReceiptIcon },
    { name: "Login", path: "/login", icon: LoginIcon },
  ];

  if (isMobile) {
    return (
      <nav>
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetContent side="left" className="duration-300 ease-out">
            <SheetHeader>
              <SheetTitle>
                <img className="h-15" src="./logo.svg" alt="logo" />
              </SheetTitle>
            </SheetHeader>

            <ul className="p-3">
              {navItems.map(({ icon: Icon, ...item }) => (
                <li className="rounded-lg items-center mt-2" key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `flex gap-3 p-3 rounded-md ${isActive ? "bg-indigo-200 text-indigo-800" : "text-gray-700 hover:bg-gray-200"}`
                    }
                  >
                    <Icon /> <span>{item.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </SheetContent>
        </Sheet>
      </nav>
    );
  }

  return (
    <>
      <nav className={className}>
        <div className="flex h-[64px] items-center text-lg font-bold text-purple-600">
          <img className="h-13 m-5" src="./logo.svg" alt="logo" />
        </div>
        <ul className="p-3">
          {navItems.map((item) => (
            <li className="rounded-lg items-center mt-2" key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex gap-3 p-3 rounded-md ${isActive ? "bg-indigo-200 text-indigo-800" : "text-gray-700 hover:bg-gray-200"}`
                }
              >
                <item.icon /> <span>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

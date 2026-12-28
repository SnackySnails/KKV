import {
  House as HomeIcon,
  Users as CustomersIcon,
  Calendar as CalendarIcon,
  Receipt as ReceiptIcon,
  type LucideIcon,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import type { mobileMenuStateControl } from "./layout.types";

const navItems: { name: string; path: string; icon: LucideIcon }[] = [
  { name: "Áttekintés", path: "/", icon: HomeIcon },
  { name: "Ügyfelek", path: "/clients", icon: CustomersIcon },
  { name: "Naptár", path: "/calendar", icon: CalendarIcon },
  { name: "Számlák", path: "/invoices", icon: ReceiptIcon },
];

const SidebarMenuItems = ({ onNavigate }: { onNavigate: () => void }) => {
  return (
    <ul className="p-3">
      {navItems.map(({ icon: IconType, name: menuItemName, path: navPath }) => (
        <li className="rounded-lg mt-2" key={navPath}>
          <NavLink
            onClick={onNavigate}
            to={navPath}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-md ${
                isActive
                  ? "bg-indigo-200 text-indigo-800"
                  : "text-gray-700 hover:bg-gray-200"
              }`
            }
          >
            <IconType /> <span>{menuItemName}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default function Sidebar({
  className = "",
  mobileMenuState,
}: {
  className?: string;
  mobileMenuState: mobileMenuStateControl;
}) {
  return (
    <>
      {mobileMenuState.isMobile ? (
        <nav className={className}>
          <Sheet open={mobileMenuState.open} onOpenChange={mobileMenuState.setOpen}>
            <SheetContent side="left" className="duration-300 ease-out">
              <SheetHeader>
                <SheetTitle>
                  <img className="h-16" src="./logo.svg" alt="logo" />
                </SheetTitle>
              </SheetHeader>

              <SidebarMenuItems onNavigate={()=>mobileMenuState.setOpen(false)}/>
            </SheetContent>
          </Sheet>
        </nav>
      ) : (
        <nav className={className}>
          <div className="flex h-[64px] items-center text-lg font-bold text-purple-600">
            <img className="h-14 m-5" src="./logo.svg" alt="logo" />
          </div>
          <SidebarMenuItems onNavigate={()=>mobileMenuState.setOpen(false)}/>
        </nav>
      )}
    </>
  );
}

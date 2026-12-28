import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { useEffect, useState } from "react";
import { cn } from "cn";

export default function AppShell() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const mobileMenuState = {
    isMobile: isMobile,
    open: isMobileMenuOpen,
    setOpen: setIsMobileMenuOpen,
  };

  const appShellClasses = cn("bg-slate-50 h-screen", !isMobile && "bg-slate-50 h-screen grid grid-cols-[240px_1fr] grid-rows-[64px_1fr]")
  const sidebarClasses = cn("bg-white border-r rounded-bl-xl", !isMobile && "col-start-1 row-start-1 row-span-2")

  return (
    <div className={appShellClasses}>
      <Header
        className="p-5 bg-white border-b flex items-center gap-2"
        mobileMenuState={mobileMenuState}
      />
      <Sidebar
        className={sidebarClasses}
        mobileMenuState={mobileMenuState}
      />
      <Outlet />
    </div>
  );
}

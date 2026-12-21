import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { useEffect, useState } from "react";

export default function AppShell() {
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  if (!isMobile) {
    return (
      <>
        <div className="bg-slate-50 grid grid-cols-[240px_1fr] grid-rows-[64px_1fr] h-screen">
          <Sidebar className="bg-white border-r row-span-2 rounded-bl-xl"/>
          <Header className="p-5 bg-white border-b flex items-center gap-2" />
          <Outlet />
        </div>
      </>
    );
  } else {
    return (
      <>
        <div className="bg-slate-50 h-screen">
          <Sidebar
            className="bg-white border-r-3 row-span-2 rounded-bl-xl"
            isMobile={isMobile}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
          />
          <Header className="p-5 bg-white border-b-3 flex items-center gap-2" isMobile={isMobile}  isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen}/>
          <Outlet />
        </div>
      </>
    );
  }
}

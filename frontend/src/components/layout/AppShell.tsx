import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';

export default function AppShell() {
  return (
    <>
      <main className="bg-slate-50 grid grid-cols-[240px_1fr] grid-rows-[64px_1fr] h-screen">
        <Sidebar className="bg-white border-r-3 row-span-2 rounded-bl-xl" />
        <Header className="p-5 bg-white border-b-3 flex items-center gap-2" />
        <Outlet />
      </main>
    </>
  );
}

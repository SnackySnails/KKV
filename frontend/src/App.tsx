import { useState } from "react";
import "./App.css";
import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";
import AppShell from "./components/layout/AppShell";

function App() {
  return (
    <div className="bg-gray-300 grid grid-cols-[240px_1fr] grid-rows-[64px_1fr] h-screen">
      <Sidebar className="bg-white border-r-3 row-span-2 rounded-bl-xl"/>
      <Header className="p-5 bg-white border-b-3 flex items-center gap-2" />
      <AppShell className="bg-slate-50 flex items-center justify-center"/>
    </div>
  );
}

export default App;

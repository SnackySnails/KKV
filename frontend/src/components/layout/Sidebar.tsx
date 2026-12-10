import {
  House as HomeIcon,
  Users as CostumersIcon,
  Calendar as CalendarIcon,
  Receipt as ReceiptIcon
} from "lucide-react";


export default function Sidebar({className = ""}) {
  return(
  <>
  <aside className={className}>
    <div className="flex justify-center h-[64px] items-center text-lg font-bold text-purple-600">SAAS</div>
    <ul className="p-3">
      <li className="flex gap-3 rounded-lg items-center p-3 bg-indigo-200 text-indigo-800"><HomeIcon /> <span>Áttekintés</span></li>
      <li className="flex gap-3 rounded-lg items-center p-3"><CostumersIcon /> <span>Ügyfelek</span></li>
      <li className="flex gap-3 rounded-lg items-center p-3"><CalendarIcon /> <span>Naptár</span></li>
      <li className="flex gap-3 rounded-lg items-center p-3"><ReceiptIcon /> <span>Számlák</span></li>
    </ul>
  </aside>
  </>
)
}

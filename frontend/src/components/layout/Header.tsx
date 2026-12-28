import {
  Bell as BellIcon,
  EllipsisVertical as EllipsisVerticalIcon,
  Search as SearchIcon,
  Menu as MenuIcon,
  LogOut,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import useAuth from "../../features/auth/AuthContext";
import { Button } from "../ui/button";
import type { mobileMenuStateControl } from "./layout.types";
import type { ComponentProps } from "react";

export default function Header({ mobileMenuState, ...props }: ComponentProps<"header"> & { mobileMenuState: mobileMenuStateControl }) {
  const { logout } = useAuth();
  return (
    <>
      <header {...props}>
        {mobileMenuState.isMobile && (
          <Button
            variant="secondary"
            onClick={() => {
              mobileMenuState.setOpen(!mobileMenuState.open);
            }}
          >
            <MenuIcon className="h-5 w-5" />
          </Button>
        )}

        <div className="font-bold flex gap-2 items-center flex-1">
          Áttekintés{" "}
          <Button variant="secondary" className="p-1 w-fit rounded-md">
            <EllipsisVerticalIcon size={20} />
          </Button>
        </div>
        <div id="searchbar-wrapper" className="relative">
          <SearchIcon
            size={20}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            placeholder="Keresés..."
            className={`p-1 pl-8 rounded-md bg-gray-50 placeholder:text-gray-500 border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
          />
        </div>
        <Button
          id="notification-button"
          className="relative rounded-md"
          variant="ghost"
          size="icon-lg"
        >
          <div className="notification-badge absolute top-1 right-2 bg-indigo-600 text-white rounded-full border-white border-2 w-3 h-3" />
          <BellIcon/>
        </Button>
        <Avatar className="h-10 w-10">
          <AvatarImage
            alt="Profile"
            src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
          ></AvatarImage>
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>

        <Button
          variant="secondary"
          className="py-3 hover:bg-red-50 hover:text-red-600"
          onClick={logout}
        >
          <LogOut /> {!mobileMenuState.isMobile && <span>Kijelentkezés</span>}
        </Button>
      </header>
    </>
  );
}

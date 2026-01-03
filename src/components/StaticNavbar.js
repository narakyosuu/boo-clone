import { useState } from "react";
import {
  IconMenu2,
  IconSearch,
  IconBell,
  IconCoin,
  IconChevronDown,
} from "@tabler/icons-react";

export default function StaticNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-gray-900 text-white px-4 py-3 flex items-center gap-4">
      {/* 1. Hamburger */}
      <button>
        <IconMenu2 size={24} />
      </button>

      {/* 2. Logo */}
      <div className="font-bold text-xl tracking-wide shrink-0">BOO</div>

      {/* 3. Search Bar (DOMINANT) */}
      <div className="flex-1">
        <div className="relative">
          <IconSearch
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="search"
            className="w-full bg-gray-800 text-sm pl-10 pr-4 py-2.5 rounded-md
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* 4. Notification */}
      <button className="shrink-0">
        <IconBell size={22} />
      </button>

      {/* 5. Coin (hidden on md and below) */}
      <div className="hidden lg:flex items-center gap-1 bg-gray-800 px-3 py-1 rounded-full text-sm shrink-0">
        <IconCoin size={18} className="text-yellow-400" />
        <span>300</span>
      </div>

      {/* 6. User Dropdown (hidden on md and below) */}
      <div className="hidden lg:relative lg:block shrink-0">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 bg-gray-800 px-3 py-2 rounded-md text-sm"
        >
          Irfan Fadhillah
          <IconChevronDown size={16} />
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-40 bg-white text-gray-800 rounded-md shadow-lg overflow-hidden">
            <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">
              Profile
            </button>
            <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">
              Settings
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

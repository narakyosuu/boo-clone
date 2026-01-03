import { useEffect, useState } from "react";
import {
  IconHome,
  IconHeartHandshake,
  IconMessage,
  IconUser,
  IconDatabase,
  IconChecklist,
  IconBooks,
  IconBrandGooglePlay,
  IconBrandApple,
  IconWorld,
  IconHeartFilled,
} from "@tabler/icons-react";

export default function StaticSidebar() {
  const [openLang, setOpenLang] = useState(false);
  const [languages, setLanguages] = useState([]);
  const [selectedLang, setSelectedLang] = useState("English");

  useEffect(() => {
    fetch("/api/languages")
      .then((res) => res.json())
      .then((data) => setLanguages(data));
  }, []);

  return (
    <aside className="w-64 bg-gray-900 text-white h-screen flex flex-col px-4 py-6 min-h-0">
      {/* ================= 🔼 TOP SECTION (SCROLLABLE) ================= */}
      <div className="flex-1 min-h-0 overflow-y-auto space-y-3 scrollbar-hide">
        <SidebarItem icon={<IconHome size={20} />} label="Home" />
        <SidebarItem icon={<IconHeartHandshake size={20} />} label="Match" />
        <SidebarItem icon={<IconMessage size={20} />} label="Messages" />
        <SidebarItem icon={<IconUser size={20} />} label="Profile" />
        <SidebarItem
          icon={<IconDatabase size={20} />}
          label="Personality Database"
        />
        <SidebarItem
          icon={<IconChecklist size={20} />}
          label="Personality Tests"
        />
        <SidebarItem icon={<IconBooks size={20} />} label="Resources" />
      </div>

      {/* ================= 🔽 BOTTOM SECTION (FIXED) ================= */}
      <div className="mt-4 shrink-0 text-xs text-gray-400 space-y-4 relative">
        {/* App Icons */}
        <div className="flex gap-3">
          <CircleIcon>
            <IconBrandGooglePlay size={18} />
          </CircleIcon>
          <CircleIcon>
            <IconBrandApple size={18} />
          </CircleIcon>
        </div>

        {/* Language Selector */}
        <div className="relative inline-block">
          {openLang && (
            <div className="absolute bottom-10 left-0 bg-white text-gray-800 rounded-md shadow-lg w-40 overflow-hidden z-10">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setSelectedLang(lang.label);
                    setOpenLang(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                >
                  {lang.label}
                </button>
              ))}
            </div>
          )}

          <button
            onClick={() => setOpenLang(!openLang)}
            className="flex items-center gap-2 bg-gray-800 text-white px-3 py-1.5 rounded-md text-xs"
          >
            <IconWorld size={14} />
            {selectedLang}
          </button>
        </div>

        {/* Motto */}
        <div className="flex items-center gap-1">
          <span>We stand for love.</span>
          <IconHeartFilled size={12} className="text-pink-500" />
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap gap-x-2 gap-y-1">
          <a href="#" className="hover:underline">
            Terms
          </a>
          <a href="#" className="hover:underline">
            Privacy
          </a>
          <a href="#" className="hover:underline">
            FAQ
          </a>
          <a href="#" className="hover:underline">
            Safety Tips
          </a>
        </div>

        {/* ✅ COPYRIGHT — SEKARANG 100% AMAN */}
        <div className="pt-2 text-[11px] text-gray-500">
          © 2026 Boo Enterprise, Inc.
        </div>
      </div>
    </aside>
  );
}

/* ================= Helper Components ================= */

function SidebarItem({ icon, label }) {
  return (
    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-800 text-sm">
      {icon}
      <span>{label}</span>
    </button>
  );
}

function CircleIcon({ children }) {
  return (
    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800">
      {children}
    </div>
  );
}

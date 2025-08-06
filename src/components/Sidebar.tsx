"use client";

import { cn } from "@/utils/formatting";

const navigationItems = [
  {
    name: "Dashboard",
    href: "/",
    current: true,
  },
  {
    name: "Transactions",
    // href: "/transactions",
    current: false,
  },
  {
    name: "Reports",
    // href: "/reports",
    current: false,
  },
  {
    name: "Settings",
    // href: "/settings",
    current: false,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white min-h-screen">
      <nav className="mt-6 px-4 pr-8">
        <ul className="space-y-1">
          {navigationItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className={cn(
                  "flex items-center px-3 py-2.5 text-sm font-medium rounded-full",
                  item.current
                    ? "bg-[#38677629] text-[#3A6C7B]"
                    : "hover:bg-gray-100"
                )}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

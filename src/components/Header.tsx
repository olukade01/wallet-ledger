"use client";

import { Search, Grid2X2 } from "lucide-react";
import MobileSidebar from "./MobileSidebar";
import Image from "next/image";

export default function Header() {
  return (
    <header className="px-4 lg:px-6 py-3 lg:py-4">
      <div className="flex items-center justify-between">
        {/* Logo and Mobile Menu */}
        <div className="flex items-center space-x-3 lg:space-x-4">
          <MobileSidebar />
          <div className="relative w-[100px] h-[20px]">
            <Image
              src="/images/logo.png"
              alt="logo"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>

        {/* Right side actions */}
        <div className="flex items-center space-x-2 lg:space-x-6">
          <Search size={20} />
          <Grid2X2 size={20} />
          <div className="relative w-[30px] h-[30px]">
            <Image
              src="/images/avatar.png"
              alt="logo"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

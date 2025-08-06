"use client";

import { ChevronDown, MoreHorizontal } from "lucide-react";
import { collaborators } from "@/data/sampleData";
import Image from "next/image";

export default function WalletLedgerHeader() {
  return (
    <div className="bg-white pr-4 mb-7 space-y-6 lg:pr-6 pt-5 lg:pt-6">
      {/* Title and Status */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
        <div className="flex space-x-3 ">
          <div className="flex items-center space-x-2">
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900 tracking-tight">
              Wallet Ledger
            </h1>
            <ChevronDown size={20} className="text-gray-500" />
          </div>
          <span className="px-3 py-1 bg-[#34616F17] text-sm font-medium rounded-full w-fit flex gap-2 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#087A2E]" />
            Active
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <button className="px-3 lg:px-4 py-2 bg-[#4B8B9F] rounded-full flex items-center space-x-2 text-sm lg:text-base shadow-sm">
            <span>Share</span>
          </button>
          <button className="p-2 border rounded-full">
            <MoreHorizontal size={20} />
          </button>
        </div>
      </div>

      {/* Collaborators */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-5 space-y-2 sm:space-y-0">
        <div className="flex items-center space-x-3">
          <div className="flex -space-x-2">
            {collaborators.map((collaborator, index) => (
              <div
                key={collaborator.id}
                className="relative w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center border-2 border-white shadow-sm"
                style={{ zIndex: collaborators.length - index }}
              >
                <Image
                  src={collaborator.avatar}
                  alt="logo"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {collaborators
              .slice(0, 3)
              .map((c) => c.name)
              .join(", ")}{" "}
            +12 others
          </span>
        </div>
      </div>
    </div>
  );
}

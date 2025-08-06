"use client";

import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import WalletLedgerHeader from "@/components/WalletLedgerHeader";
import SummaryCards from "@/components/SummaryCards";
import TransactionsTable from "@/components/TransactionsTable";
import { sampleTransactions, dashboardSummary } from "@/data/sampleData";
import { cn } from "@/utils/formatting";
import { useState } from "react";
import EmptyState from "@/components/EmptyState";

export default function Dashboard() {
  const [tabOption, setTabOption] = useState("Overview");

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="flex">
        <div className="hidden lg:block">
          <Sidebar />
        </div>
        <main className="flex-1 overflow-hidden">
          <WalletLedgerHeader />
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            {["Overview", "Transactions"].map((tab) => (
              <button
                key={tab}
                onClick={() => setTabOption(tab)}
                className={cn(
                  "px-7 py-2 border-[#4B8B9F] text-sm",
                  tabOption === tab
                    ? "text-[#4B8B9F] border-b"
                    : "text-gray-500"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
          {tabOption === "Overview" && (
            <div className="p-4 lg:pl-0 lg:p-6 space-y-6">
              <SummaryCards summary={dashboardSummary} />
              <div className="w-full !overflow-scroll pt-5">
                <TransactionsTable transactions={sampleTransactions} />
              </div>
            </div>
          )}
          {tabOption === "Transactions" && (
            <EmptyState
              title="No transactions found"
              description="There are no transactions to display at the moment."
            />
          )}
        </main>
      </div>
    </div>
  );
}

"use client";

import { MoreHorizontal } from "lucide-react";
import { DashboardSummary } from "@/types/dashboard";
import { formatCurrency } from "@/utils/formatting";
import LoadingSpinner from "./LoadingSpinner";

interface SummaryCardsProps {
  summary: DashboardSummary;
  isLoading?: boolean;
}

export default function SummaryCards({
  summary,
  isLoading = false,
}: SummaryCardsProps) {
  const cards = [
    {
      title: "Total Balance",
      value: formatCurrency(summary.totalBalance),
      change: summary.balanceChange,
    },
    {
      title: "Total Credits",
      value: formatCurrency(summary.totalCredits),
      change: summary.creditsChange,
    },
    {
      title: "Total Debits",
      value: formatCurrency(summary.totalDebits),
      change: summary.debitsChange,
    },
    {
      title: "Transactions",
      value: summary.transactionCount.toString(),
      change: summary.transactionChange,
    },
  ];

  if (isLoading) return <LoadingSpinner />;

  return (
    <>
      <p className="text-xl font-bold">Summary</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card, index) => (
          <div key={index} className="bg-[#34616F17] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">{card.title}</h3>
              <button className="p-1 rounded">
                <MoreHorizontal size={24} color="#000" />
              </button>
            </div>

            <p className="text-2xl font-bold tracking-tight">{card.value}</p>

            <span className={`text-sm text-[#3E7383]`}>
              {`${card.change}%`}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

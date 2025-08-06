"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Transaction, SortField, SortDirection } from "@/types/dashboard";
import { formatCurrency } from "@/utils/formatting";
import EmptyState from "./EmptyState";
import LoadingSpinner from "./LoadingSpinner";

interface TransactionsTableProps {
  transactions: Transaction[];
  isLoading?: boolean;
}

export default function TransactionsTable({
  transactions,
  isLoading = false,
}: TransactionsTableProps) {
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedTransactions = [...transactions].sort((a, b) => {
    let aValue: string | number = a[sortField];
    let bValue: string | number = b[sortField];

    if (sortField === "date") {
      aValue = new Date(aValue as string).getTime();
      bValue = new Date(bValue as string).getTime();
    } else if (sortField === "amount") {
      aValue = Math.abs(aValue as number);
      bValue = Math.abs(bValue as number);
    }

    if (sortDirection === "asc") {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <ChevronDown size={16} className="text-gray-400" />;
    }
    return sortDirection === "asc" ? (
      <ChevronUp size={16} className="text-gray-600" />
    ) : (
      <ChevronDown size={16} className="text-gray-600" />
    );
  };

  if (isLoading) return <LoadingSpinner />;

  if (!transactions || transactions.length === 0)
    return (
      <EmptyState
        title="No transactions found"
        description="There are no transactions to display at the moment."
      />
    );

  return (
    // <div className="!overflow-scroll w-full pt-5">
    <table className="w-full">
      <thead>
        <tr>
          {[
            { field: "date" as SortField, label: "Date" },
            { field: "remark" as SortField, label: "Remark" },
            { field: "amount" as SortField, label: "Amount" },
            { field: "currency" as SortField, label: "Currency" },
            { field: "type" as SortField, label: "Type" },
          ].map(({ field, label }) => (
            <th
              key={field}
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider cursor-pointer hover:bg-gray-100"
              onClick={() => handleSort(field)}
            >
              <div className="flex items-center space-x-1">
                <span>{label}</span>
                <SortIcon field={field} />
              </div>
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        {sortedTransactions.map((transaction) => (
          <tr key={transaction.id} className="hover:bg-gray-50">
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
              {transaction.date}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {transaction.remark}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <span
                className={
                  transaction.amount >= 0 ? "text-green-600" : "text-red-600"
                }
              >
                {formatCurrency(transaction.amount)}
              </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {transaction.currency}
            </td>
            <td className="px-6 py-4 whitespace-nowrap ">
              <div className="flex items-center justify-center p-1 space-x-2 bg-[#34616F17] rounded-full ">
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    transaction.type === "Credit"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                />
                <span className="text-sm text-gray-900 font-medium">
                  {transaction.type}
                </span>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    // </div>
  );
}

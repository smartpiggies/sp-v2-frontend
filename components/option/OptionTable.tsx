"use client";

import Link from "next/link";
import { OptionItem } from "@/types";
import { formatAmount, formatAddress, getOptionStatus, formatDuration, timeRemaining } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface OptionTableProps {
  options: OptionItem[];
  isLoading?: boolean;
}

export function OptionTable({ options, isLoading }: OptionTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    );
  }

  if (!options.length) {
    return (
      <div className="flex h-40 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
        No options found
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full caption-bottom text-sm">
        <thead className="[&_tr]:border-b">
          <tr className="border-b transition-colors hover:bg-muted/50">
            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Type</th>
            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Strike</th>
            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Collateral</th>
            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Expiry</th>
            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Writer</th>
            <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
          </tr>
        </thead>
        <tbody className="[&_tr:last-child]:border-0">
          {options.map((option) => {
            const status = getOptionStatus(option.hasBeenSettled, option.hasBeenCleared, option.expiryTime);
            const remaining = timeRemaining(option.expiryTime);
            return (
              <tr
                key={option.id}
                className="border-b transition-colors hover:bg-muted/50 cursor-pointer"
              >
                <td className="p-4 align-middle">
                  <Link href={`/option/${option.id}`} className="block">
                    <span className="font-medium">
                      {option.isPut ? "Put" : "Call"}
                    </span>{" "}
                    <span className="text-muted-foreground text-xs">
                      {option.isEuropean ? "European" : "American"}
                    </span>
                  </Link>
                </td>
                <td className="p-4 align-middle">
                  <Link href={`/option/${option.id}`} className="block">
                    {formatAmount(option.strikePrice, 18, 2)}
                  </Link>
                </td>
                <td className="p-4 align-middle">
                  <Link href={`/option/${option.id}`} className="block">
                    {formatAmount(option.collateralAmount, 18, 4)}
                  </Link>
                </td>
                <td className="p-4 align-middle">
                  <Link href={`/option/${option.id}`} className="block">
                    {formatDuration(remaining)}
                  </Link>
                </td>
                <td className="p-4 align-middle">
                  <Link href={`/option/${option.id}`} className="block">
                    {formatAddress(option.writer)}
                  </Link>
                </td>
                <td className="p-4 align-middle">
                  <Badge
                    variant={
                      status === "active"
                        ? "default"
                        : status === "expired"
                        ? "secondary"
                        : status === "settled"
                        ? "destructive"
                        : "outline"
                    }
                  >
                    {status}
                  </Badge>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

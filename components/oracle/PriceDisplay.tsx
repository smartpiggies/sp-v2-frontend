"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatAmount } from "@/lib/utils";

interface PriceDisplayProps {
  settlementPrice?: bigint;
  strikePrice?: bigint;
}

export function PriceDisplay({ settlementPrice, strikePrice }: PriceDisplayProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Oracle Price</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Settlement Price</span>
          <span className="font-medium">
            {settlementPrice !== undefined ? formatAmount(settlementPrice, 18, 4) : "Pending"}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Strike Price</span>
          <span className="font-medium">
            {strikePrice !== undefined ? formatAmount(strikePrice, 18, 4) : "--"}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

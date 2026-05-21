"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { OptionItem } from "@/types";
import { formatAmount, formatAddress, getOptionStatus, formatDuration, timeRemaining } from "@/lib/utils";

interface OptionCardProps {
  option: OptionItem;
}

export function OptionCard({ option }: OptionCardProps) {
  const status = getOptionStatus(option.hasBeenSettled, option.hasBeenCleared, option.expiryTime);
  const remaining = timeRemaining(option.expiryTime);

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">
            {option.isPut ? "Put" : "Call"} {option.isEuropean ? "European" : "American"}
          </CardTitle>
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
        </div>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Strike</span>
          <span className="font-medium">{formatAmount(option.strikePrice, 18, 2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Collateral</span>
          <span className="font-medium">{formatAmount(option.collateralAmount, 18, 4)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Writer</span>
          <span className="font-medium">{formatAddress(option.writer)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Expiry</span>
          <span className="font-medium">{formatDuration(remaining)}</span>
        </div>
        <div className="pt-2">
          <Link href={`/option/${option.id}`}>
            <Button variant="outline" size="sm" className="w-full">
              View Details
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

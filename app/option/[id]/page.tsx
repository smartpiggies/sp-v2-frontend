"use client";

import { useParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function OptionDetail() {
  const params = useParams();
  const id = params.id as string;

  // Placeholder — will fetch from backend API / on-chain
  const option = {
    id,
    type: "PUT",
    style: "European",
    settlement: "Standard",
    underlying: "ETH",
    strikePrice: "$3,000",
    expiry: "2026-06-30",
    collateralToken: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    collateralAmount: "1,000 USDC",
    writer: "0x1234...5678",
    holder: "0xabcd...ef01",
    chain: "Polygon (137)",
    status: "Active",
  };

  return (
    <main className="flex min-h-screen flex-col items-center py-12 px-4">
      <div className="w-full max-w-3xl">
        <div className="flex items-center gap-3 mb-6">
          <h1 className="text-3xl font-bold">Option #{id}</h1>
          <Badge variant={option.type === "PUT" ? "destructive" : "default"}>
            {option.type}
          </Badge>
          <Badge variant="outline">{option.style}</Badge>
          <Badge variant="outline">{option.status}</Badge>
        </div>

        {/* Metadata */}
        <Card className="p-6 mb-6">
          <h2 className="font-semibold text-lg mb-4">Details</h2>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries({
              Chain: option.chain,
              Underlying: option.underlying,
              "Strike Price": option.strikePrice,
              Expiry: option.expiry,
              Settlement: option.settlement,
              "Collateral Token": option.collateralToken,
              "Collateral Amount": option.collateralAmount,
              Writer: option.writer,
              Holder: option.holder,
            }).map(([key, val]) => (
              <div key={key}>
                <p className="text-sm text-muted-foreground">{key}</p>
                <p className="font-medium text-sm">{val}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-6">
            <h3 className="font-semibold mb-3">Auction</h3>
            <p className="text-sm text-muted-foreground mb-4">
              No active auction for this option.
            </p>
            <Button variant="outline" disabled>
              Start Auction
            </Button>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-3">Settlement</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Option must expire before settlement.
            </p>
            <Button variant="outline" disabled>
              Request Settlement
            </Button>
          </Card>
        </div>

        {/* Activity */}
        <Card className="p-6 mt-6">
          <h3 className="font-semibold mb-3">Activity</h3>
          <p className="text-sm text-muted-foreground">
            No events recorded yet. Events will appear once contracts are deployed and indexed.
          </p>
        </Card>
      </div>
    </main>
  );
}

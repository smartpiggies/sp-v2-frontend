"use client";

import { useParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ARBITRUM_ONE_V1_CONTRACTS } from "@/lib/contractRegistry";

export default function OptionDetail() {
  const params = useParams();
  const id = params.id as string;

  // Placeholder — will fetch from backend API / on-chain
  const option = {
    id,
    type: "V1",
    style: "Explorer",
    settlement: "Disabled pending verification",
    underlying: "ETH, BTC, XAU, XAG, LINK",
    strikePrice: "On-chain",
    expiry: "On-chain",
    collateralToken: ARBITRUM_ONE_V1_CONTRACTS.contracts.truffleToken,
    collateralAmount: "On-chain",
    writer: "On-chain",
    holder: "On-chain",
    chain: "Arbitrum One (42161)",
    status: "Read-only",
  };

  return (
    <main className="flex min-h-screen flex-col items-center py-12 px-4">
      <div className="w-full max-w-3xl">
        <div className="flex items-center gap-3 mb-6">
          <h1 className="text-3xl font-bold">Option #{id}</h1>
          <Badge>{option.type}</Badge>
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
              Auction writes are disabled in read-only V1 explorer mode.
            </p>
            <Button variant="outline" disabled>
              Start Auction
            </Button>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-3">Settlement</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Settlement requests and payouts are disabled pending admin and oracle verification.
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
            Read-only Arbitrum V1 activity will appear here after indexing is wired.
          </p>
        </Card>
      </div>
    </main>
  );
}

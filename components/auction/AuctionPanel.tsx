"use client";

import { useState } from "react";
import { Address } from "viem";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuctionDetails, useCurrentAuctionPrice, useStartAuction, usePlaceBid, useEndAuction, useSatisfyAuction } from "@/hooks/useAuction";
import { formatAmount, formatDuration, timeRemaining } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

interface AuctionPanelProps {
  optionAddress: Address;
  chainId: number;
  isHolder?: boolean;
}

export function AuctionPanel({ optionAddress, chainId, isHolder }: AuctionPanelProps) {
  const { auction, isLoading: auctionLoading } = useAuctionDetails(optionAddress, chainId);
  const { currentPrice, isLoading: priceLoading } = useCurrentAuctionPrice(optionAddress, chainId);
  const { start, isPending: startPending } = useStartAuction(chainId);
  const { placeBid, isPending: bidPending } = usePlaceBid(chainId);
  const { end, isPending: endPending } = useEndAuction(chainId);
  const { satisfy, isPending: satisfyPending } = useSatisfyAuction(chainId);

  const [startPrice, setStartPrice] = useState("");
  const [reservePrice, setReservePrice] = useState("");
  const [auctionLength, setAuctionLength] = useState("3600");
  const [oracleFee, setOracleFee] = useState("0");

  if (auctionLoading || priceLoading) {
    return <Skeleton className="h-64 w-full" />;
  }

  const isActive = auction?.isActive ?? false;
  const remaining = auction ? timeRemaining(auction.expiryTime) : 0;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Auction</CardTitle>
          {isActive && <Badge>Active</Badge>}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {!isActive ? (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">No active auction for this option.</p>
            {isHolder && (
              <div className="space-y-3">
                <div className="space-y-1">
                  <Label>Start Price</Label>
                  <Input
                    type="number"
                    placeholder="0.0"
                    value={startPrice}
                    onChange={(e) => setStartPrice(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label>Reserve Price</Label>
                  <Input
                    type="number"
                    placeholder="0.0"
                    value={reservePrice}
                    onChange={(e) => setReservePrice(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label>Duration (seconds)</Label>
                  <Input
                    type="number"
                    placeholder="3600"
                    value={auctionLength}
                    onChange={(e) => setAuctionLength(e.target.value)}
                  />
                </div>
                <Button
                  className="w-full"
                  disabled={startPending}
                  onClick={() =>
                    start(
                      optionAddress,
                      BigInt(startPrice),
                      BigInt(reservePrice),
                      BigInt(auctionLength),
                      60n,
                      BigInt(startPrice) / 100n,
                      0n,
                      false
                    )
                  }
                >
                  {startPending ? "Starting..." : "Start Auction"}
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Start Price</span>
                <div className="font-medium">{formatAmount(auction!.startPrice, 18, 4)}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Reserve Price</span>
                <div className="font-medium">{formatAmount(auction!.reservePrice, 18, 4)}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Current Price</span>
                <div className="font-medium">{currentPrice ? formatAmount(currentPrice, 18, 4) : "--"}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Time Left</span>
                <div className="font-medium">{formatDuration(remaining)}</div>
              </div>
            </div>
            {!isHolder && (
              <div className="space-y-2">
                <div className="space-y-1">
                  <Label>Oracle Fee</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={oracleFee}
                    onChange={(e) => setOracleFee(e.target.value)}
                  />
                </div>
                <Button
                  className="w-full"
                  disabled={bidPending}
                  onClick={() => placeBid(optionAddress, BigInt(oracleFee))}
                >
                  {bidPending ? "Placing Bid..." : "Place Bid"}
                </Button>
                <Button
                  className="w-full"
                  variant="outline"
                  disabled={satisfyPending}
                  onClick={() => satisfy(optionAddress)}
                >
                  {satisfyPending ? "Satisfying..." : "Satisfy Auction"}
                </Button>
              </div>
            )}
            {isHolder && (
              <Button
                className="w-full"
                variant="destructive"
                disabled={endPending}
                onClick={() => end(optionAddress)}
              >
                {endPending ? "Ending..." : "End Auction"}
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

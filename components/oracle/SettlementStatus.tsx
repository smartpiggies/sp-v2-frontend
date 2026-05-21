"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { OptionDetails } from "@/types";
import { isExpired } from "@/lib/utils";
import { useRequestSettlement, useSettleOption } from "@/hooks/usePiggyOption";
import { Address } from "viem";

interface SettlementStatusProps {
  optionAddress: Address;
  chainId: number;
  details: OptionDetails;
}

export function SettlementStatus({ optionAddress, chainId, details }: SettlementStatusProps) {
  const { request, isPending: requestPending } = useRequestSettlement(optionAddress, chainId);
  const { settle, isPending: settlePending } = useSettleOption(optionAddress, chainId);

  const expired = isExpired(details.expiryTime);
  const canRequest = expired && !details.hasBeenSettled && !details.hasBeenCleared && details.settlementPrice === 0n;
  const canSettle = expired && !details.hasBeenSettled && !details.hasBeenCleared;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Settlement</CardTitle>
          {details.hasBeenSettled ? (
            <Badge variant="destructive">Settled</Badge>
          ) : details.hasBeenCleared ? (
            <Badge variant="outline">Cleared</Badge>
          ) : expired ? (
            <Badge variant="secondary">Expired</Badge>
          ) : (
            <Badge>Active</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {canRequest && (
          <Button
            className="w-full"
            disabled={requestPending}
            onClick={() => request(0n)}
          >
            {requestPending ? "Requesting..." : "Request Settlement Price"}
          </Button>
        )}
        {canSettle && details.settlementPrice !== 0n && (
          <Button
            className="w-full"
            disabled={settlePending}
            onClick={() => settle()}
          >
            {settlePending ? "Settling..." : "Settle Option"}
          </Button>
        )}
        {details.hasBeenSettled && (
          <p className="text-sm text-muted-foreground">
            This option has been settled. Check transaction history for payout details.
          </p>
        )}
        {!expired && (
          <p className="text-sm text-muted-foreground">
            This option is still active. Settlement will be available after expiry.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

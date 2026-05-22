"use client";

import { useEffect, useState } from "react";
import { getPublicClient } from "@/lib/viem";
import { Address, Log } from "viem";
import { piggyFactoryAbi } from "@/lib/abis";
import { getContractAddresses } from "@/lib/contracts";

export interface FactoryEvent {
  type: "PiggyCreated";
  creator: Address;
  piggyAddress: Address;
  collateralToken: Address;
  isPut: boolean;
  isEuropean: boolean;
  strikePrice: bigint;
  expiryTime: bigint;
  blockNumber: bigint;
  transactionHash: string;
}

export function useFactoryEvents(chainId: number) {
  const [events, setEvents] = useState<FactoryEvent[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function fetchEvents() {
      setIsLoading(true);
      try {
        const { factory } = getContractAddresses(chainId);
        if (!factory) {
          setEvents([]);
          return;
        }
        const client = getPublicClient(chainId);
        const logs = await client.getLogs({
          address: factory,
          event: piggyFactoryAbi[0], // PiggyCreated event
          fromBlock: 0n,
          toBlock: "latest",
        });
        if (cancelled) return;
        const mapped = logs.map((log: Log) => {
          const args = (log as any).args;
          return {
            type: "PiggyCreated" as const,
            creator: args.creator,
            piggyAddress: args.piggyAddress,
            collateralToken: args.collateralToken,
            isPut: args.isPut,
            isEuropean: args.isEuropean,
            strikePrice: args.strikePrice,
            expiryTime: args.expiryTime,
            blockNumber: log.blockNumber ?? 0n,
            transactionHash: log.transactionHash ?? "",
          };
        });
        setEvents(mapped);
      } catch (e) {
        console.error(e);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    fetchEvents();
    return () => {
      cancelled = true;
    };
  }, [chainId]);

  return { events, isLoading };
}

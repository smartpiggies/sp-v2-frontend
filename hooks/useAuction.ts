"use client";

import { useReadContract, useWriteContract } from "wagmi";
import { Address } from "viem";
import { auctionManagerAbi } from "@/lib/abis";
import { toast } from "sonner";
import { AuctionDetails } from "@/types";
import { getContractAddresses, READ_ONLY_EXPLORER_MODE } from "@/lib/contracts";

export function useAuctionDetails(optionAddress: Address, chainId?: number) {
  const { auctionManager } = chainId ? getContractAddresses(chainId) : {};
  const { data, isLoading, error } = useReadContract({
    address: auctionManager,
    abi: auctionManagerAbi,
    functionName: "getAuctionDetails",
    args: [optionAddress],
    chainId,
    query: { enabled: !!optionAddress && !!chainId && !!auctionManager },
  });
  return { auction: data as AuctionDetails | undefined, isLoading, error };
}

export function useIsAuctionActive(optionAddress: Address, chainId?: number) {
  const { auctionManager } = chainId ? getContractAddresses(chainId) : {};
  const { data, isLoading } = useReadContract({
    address: auctionManager,
    abi: auctionManagerAbi,
    functionName: "isAuctionActive",
    args: [optionAddress],
    chainId,
    query: { enabled: !!optionAddress && !!chainId && !!auctionManager },
  });
  return { isActive: !!data, isLoading };
}

export function useCurrentAuctionPrice(optionAddress: Address, chainId?: number) {
  const { auctionManager } = chainId ? getContractAddresses(chainId) : {};
  const { data, isLoading } = useReadContract({
    address: auctionManager,
    abi: auctionManagerAbi,
    functionName: "getCurrentAuctionPrice",
    args: [optionAddress],
    chainId,
    query: { enabled: !!optionAddress && !!chainId && !!auctionManager },
  });
  return { currentPrice: data as bigint | undefined, isLoading };
}

export function useStartAuction(chainId?: number) {
  const { writeContract, isPending } = useWriteContract();
  const { auctionManager } = chainId ? getContractAddresses(chainId) : {};
  const start = async (
    optionAddress: Address,
    startPrice: bigint,
    reservePrice: bigint,
    auctionLength: bigint,
    timeStep: bigint,
    priceStep: bigint,
    limitPrice: bigint,
    bidLimitSet: boolean
  ) => {
    if (READ_ONLY_EXPLORER_MODE) {
      toast.error("Auction write flows are disabled in read-only V1 explorer mode");
      return;
    }
    if (!chainId) return;
    if (!auctionManager) return;
    writeContract(
      {
        address: auctionManager,
        abi: auctionManagerAbi,
        functionName: "startAuction",
        args: [optionAddress, startPrice, reservePrice, auctionLength, timeStep, priceStep, limitPrice, bidLimitSet],
        chainId,
      },
      {
        onSuccess: () => toast.success("Auction started"),
        onError: (err) => toast.error(err.message || "Start auction failed"),
      }
    );
  };
  return { start, isPending };
}

export function usePlaceBid(chainId?: number) {
  const { writeContract, isPending } = useWriteContract();
  const { auctionManager } = chainId ? getContractAddresses(chainId) : {};
  const placeBid = async (optionAddress: Address, oracleFee: bigint) => {
    if (READ_ONLY_EXPLORER_MODE) {
      toast.error("Auction write flows are disabled in read-only V1 explorer mode");
      return;
    }
    if (!chainId) return;
    if (!auctionManager) return;
    writeContract(
      {
        address: auctionManager,
        abi: auctionManagerAbi,
        functionName: "placeBid",
        args: [optionAddress, oracleFee],
        chainId,
      },
      {
        onSuccess: () => toast.success("Bid placed"),
        onError: (err) => toast.error(err.message || "Bid failed"),
      }
    );
  };
  return { placeBid, isPending };
}

export function useEndAuction(chainId?: number) {
  const { writeContract, isPending } = useWriteContract();
  const { auctionManager } = chainId ? getContractAddresses(chainId) : {};
  const end = async (optionAddress: Address) => {
    if (READ_ONLY_EXPLORER_MODE) {
      toast.error("Auction write flows are disabled in read-only V1 explorer mode");
      return;
    }
    if (!chainId) return;
    if (!auctionManager) return;
    writeContract(
      {
        address: auctionManager,
        abi: auctionManagerAbi,
        functionName: "endAuction",
        args: [optionAddress],
        chainId,
      },
      {
        onSuccess: () => toast.success("Auction ended"),
        onError: (err) => toast.error(err.message || "End auction failed"),
      }
    );
  };
  return { end, isPending };
}

export function useSatisfyAuction(chainId?: number) {
  const { writeContract, isPending } = useWriteContract();
  const { auctionManager } = chainId ? getContractAddresses(chainId) : {};
  const satisfy = async (optionAddress: Address) => {
    if (READ_ONLY_EXPLORER_MODE) {
      toast.error("Auction write flows are disabled in read-only V1 explorer mode");
      return;
    }
    if (!chainId) return;
    if (!auctionManager) return;
    writeContract(
      {
        address: auctionManager,
        abi: auctionManagerAbi,
        functionName: "satisfyAuction",
        args: [optionAddress],
        chainId,
      },
      {
        onSuccess: () => toast.success("Auction satisfied"),
        onError: (err) => toast.error(err.message || "Satisfy auction failed"),
      }
    );
  };
  return { satisfy, isPending };
}

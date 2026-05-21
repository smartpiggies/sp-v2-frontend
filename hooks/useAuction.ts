"use client";

import { useReadContract, useWriteContract } from "wagmi";
import { Address } from "viem";
import { auctionManagerAbi } from "@/lib/abis";
import { toast } from "sonner";
import { AuctionDetails } from "@/types";

export function useAuctionDetails(optionAddress: Address, chainId?: number) {
  const { data, isLoading, error } = useReadContract({
    address: process.env.NEXT_PUBLIC_AUCTION_MANAGER as Address,
    abi: auctionManagerAbi,
    functionName: "getAuctionDetails",
    args: [optionAddress],
    chainId,
    query: { enabled: !!optionAddress && !!chainId },
  });
  return { auction: data as AuctionDetails | undefined, isLoading, error };
}

export function useIsAuctionActive(optionAddress: Address, chainId?: number) {
  const { data, isLoading } = useReadContract({
    address: process.env.NEXT_PUBLIC_AUCTION_MANAGER as Address,
    abi: auctionManagerAbi,
    functionName: "isAuctionActive",
    args: [optionAddress],
    chainId,
    query: { enabled: !!optionAddress && !!chainId },
  });
  return { isActive: !!data, isLoading };
}

export function useCurrentAuctionPrice(optionAddress: Address, chainId?: number) {
  const { data, isLoading } = useReadContract({
    address: process.env.NEXT_PUBLIC_AUCTION_MANAGER as Address,
    abi: auctionManagerAbi,
    functionName: "getCurrentAuctionPrice",
    args: [optionAddress],
    chainId,
    query: { enabled: !!optionAddress && !!chainId },
  });
  return { currentPrice: data as bigint | undefined, isLoading };
}

export function useStartAuction(chainId?: number) {
  const { writeContract, isPending } = useWriteContract();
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
    if (!chainId) return;
    writeContract(
      {
        address: process.env.NEXT_PUBLIC_AUCTION_MANAGER as Address,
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
  const placeBid = async (optionAddress: Address, oracleFee: bigint) => {
    if (!chainId) return;
    writeContract(
      {
        address: process.env.NEXT_PUBLIC_AUCTION_MANAGER as Address,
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
  const end = async (optionAddress: Address) => {
    if (!chainId) return;
    writeContract(
      {
        address: process.env.NEXT_PUBLIC_AUCTION_MANAGER as Address,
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
  const satisfy = async (optionAddress: Address) => {
    if (!chainId) return;
    writeContract(
      {
        address: process.env.NEXT_PUBLIC_AUCTION_MANAGER as Address,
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

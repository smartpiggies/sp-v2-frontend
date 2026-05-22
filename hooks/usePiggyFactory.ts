"use client";

import { useAccount, useWriteContract, useReadContract } from "wagmi";
import { piggyFactoryAbi } from "@/lib/abis";
import { getContractAddresses, READ_ONLY_EXPLORER_MODE } from "@/lib/contracts";
import { toast } from "sonner";

export function useCreatePiggy(chainId: number) {
  const { address } = useAccount();
  const { writeContract, isPending, data: hash } = useWriteContract();
  const { factory } = getContractAddresses(chainId);

  const createPiggy = async (params: {
    collateralToken: `0x${string}`;
    dataResolver: `0x${string}`;
    arbiter: `0x${string}`;
    collateralAmount: bigint;
    lotSize: bigint;
    strikePrice: bigint;
    expiryTime: bigint;
    isEuropean: boolean;
    isPut: boolean;
  }) => {
    if (READ_ONLY_EXPLORER_MODE) {
      toast.error("Write flows are disabled in read-only V1 explorer mode");
      return;
    }
    if (!address) {
      toast.error("Please connect your wallet");
      return;
    }
    if (!factory) {
      toast.error("No verified SmartPiggies contract for this chain");
      return;
    }
    writeContract(
      {
        address: factory,
        abi: piggyFactoryAbi,
        functionName: "createPiggy",
        args: [
          params.collateralToken,
          params.dataResolver,
          params.arbiter,
          params.collateralAmount,
          params.lotSize,
          params.strikePrice,
          params.expiryTime,
          params.isEuropean,
          params.isPut,
        ],
        chainId,
      },
      {
        onSuccess: () => toast.success("Transaction submitted"),
        onError: (err) => toast.error(err.message || "Transaction failed"),
      }
    );
  };

  return { createPiggy, isPending, hash };
}

export function useCreateRFP(chainId: number) {
  const { address } = useAccount();
  const { writeContract, isPending, data: hash } = useWriteContract();
  const { factory } = getContractAddresses(chainId);

  const createRFP = async (params: {
    collateralToken: `0x${string}`;
    dataResolver: `0x${string}`;
    arbiter: `0x${string}`;
    reqCollateral: bigint;
    lotSize: bigint;
    strikePrice: bigint;
    expiryTime: bigint;
    isEuropean: boolean;
    isPut: boolean;
  }) => {
    if (READ_ONLY_EXPLORER_MODE) {
      toast.error("Write flows are disabled in read-only V1 explorer mode");
      return;
    }
    if (!address) {
      toast.error("Please connect your wallet");
      return;
    }
    if (!factory) {
      toast.error("No verified SmartPiggies contract for this chain");
      return;
    }
    writeContract(
      {
        address: factory,
        abi: piggyFactoryAbi,
        functionName: "createRFP",
        args: [
          params.collateralToken,
          params.dataResolver,
          params.arbiter,
          params.reqCollateral,
          params.lotSize,
          params.strikePrice,
          params.expiryTime,
          params.isEuropean,
          params.isPut,
        ],
        chainId,
      },
      {
        onSuccess: () => toast.success("Transaction submitted"),
        onError: (err) => toast.error(err.message || "Transaction failed"),
      }
    );
  };

  return { createRFP, isPending, hash };
}

export function useFactoryAdmin(chainId: number) {
  const { factory } = getContractAddresses(chainId);
  const { data: admin, isLoading } = useReadContract({
    address: factory,
    abi: piggyFactoryAbi,
    functionName: "getAdmin",
    chainId,
    query: { enabled: !!factory },
  });
  return { admin, isLoading };
}

export function useFactoryFeeParameters(chainId: number) {
  const { factory } = getContractAddresses(chainId);
  const { data, isLoading } = useReadContract({
    address: factory,
    abi: piggyFactoryAbi,
    functionName: "getFeeParameters",
    chainId,
    query: { enabled: !!factory },
  });
  const [feeAddress, feePercent, feeResolution] = data ?? [];
  return { feeAddress, feePercent, feeResolution, isLoading };
}

"use client";

import { useReadContract, useWriteContract } from "wagmi";
import { Address } from "viem";
import { oracleResolverAbi, oracleRegistryAbi } from "@/lib/abis";
import { toast } from "sonner";
import { PriceRequest } from "@/types";
import { getContractAddresses, READ_ONLY_EXPLORER_MODE } from "@/lib/contracts";

export function useRequestPrice(resolverAddress: Address, chainId?: number) {
  const { writeContract, isPending, data: hash } = useWriteContract();
  const request = async (
    targetContract: Address,
    expiryTime: bigint,
    requestType: number,
    value?: bigint
  ) => {
    if (READ_ONLY_EXPLORER_MODE) {
      toast.error("Oracle write flows are disabled pending verification");
      return;
    }
    if (!chainId) return;
    writeContract(
      {
        address: resolverAddress,
        abi: oracleResolverAbi,
        functionName: "requestPrice",
        args: [targetContract, expiryTime, requestType],
        chainId,
        value,
      },
      {
        onSuccess: () => toast.success("Price request submitted"),
        onError: (err) => toast.error(err.message || "Price request failed"),
      }
    );
  };
  return { request, isPending, hash };
}

export function usePriceRequest(resolverAddress: Address, requestId: bigint, chainId?: number) {
  const { data, isLoading } = useReadContract({
    address: resolverAddress,
    abi: oracleResolverAbi,
    functionName: "getPriceRequest",
    args: [requestId],
    chainId,
    query: { enabled: !!resolverAddress && !!chainId },
  });
  return { priceRequest: data as PriceRequest | undefined, isLoading };
}

export function useOracleRegistry(chainId?: number) {
  const registryAddress = chainId ? getContractAddresses(chainId).oracleRegistry : undefined;

  const { data: oracleCount, isLoading: countLoading } = useReadContract({
    address: registryAddress,
    abi: oracleRegistryAbi,
    functionName: "getOracleCount",
    chainId,
    query: { enabled: !!registryAddress && !!chainId },
  });

  const { data: allOracles, isLoading: allLoading } = useReadContract({
    address: registryAddress,
    abi: oracleRegistryAbi,
    functionName: "getAllOracles",
    chainId,
    query: { enabled: !!registryAddress && !!chainId },
  });

  const { data: primaryOracle, isLoading: primaryLoading } = useReadContract({
    address: registryAddress,
    abi: oracleRegistryAbi,
    functionName: "getPrimaryOracle",
    chainId,
    query: { enabled: !!registryAddress && !!chainId },
  });

  return {
    oracleCount: oracleCount as bigint | undefined,
    allOracles: allOracles as Address[] | undefined,
    primaryOracle: primaryOracle as Address | undefined,
    isLoading: countLoading || allLoading || primaryLoading,
  };
}

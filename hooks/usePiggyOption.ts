"use client";

import { useReadContract, useWriteContract, useAccount } from "wagmi";
import { Address } from "viem";
import { piggyOptionAbi } from "@/lib/abis";
import { toast } from "sonner";
import { OptionDetails } from "@/types";
import { READ_ONLY_EXPLORER_MODE } from "@/lib/contracts";

export function useOptionDetails(optionAddress: Address, chainId?: number) {
  const { data, isLoading, error } = useReadContract({
    address: optionAddress,
    abi: piggyOptionAbi,
    functionName: "getDetails",
    chainId,
    query: { enabled: !!optionAddress && !!chainId },
  });
  return { details: data as OptionDetails | undefined, isLoading, error };
}

export function useTransferOption(optionAddress: Address, chainId?: number) {
  const { writeContract, isPending } = useWriteContract();
  const transfer = async (to: Address) => {
    if (READ_ONLY_EXPLORER_MODE) {
      toast.error("Write flows are disabled in read-only V1 explorer mode");
      return;
    }
    if (!chainId) return;
    writeContract(
      {
        address: optionAddress,
        abi: piggyOptionAbi,
        functionName: "transfer",
        args: [to],
        chainId,
      },
      {
        onSuccess: () => toast.success("Transfer submitted"),
        onError: (err) => toast.error(err.message || "Transfer failed"),
      }
    );
  };
  return { transfer, isPending };
}

export function useRequestSettlement(optionAddress: Address, chainId?: number) {
  const { writeContract, isPending } = useWriteContract();
  const request = async (oracleFee: bigint, value?: bigint) => {
    if (READ_ONLY_EXPLORER_MODE) {
      toast.error("Settlement flows are disabled pending admin/oracle verification");
      return;
    }
    if (!chainId) return;
    writeContract(
      {
        address: optionAddress,
        abi: piggyOptionAbi,
        functionName: "requestSettlementPrice",
        args: [oracleFee],
        chainId,
        value,
      },
      {
        onSuccess: () => toast.success("Settlement price requested"),
        onError: (err) => toast.error(err.message || "Request failed"),
      }
    );
  };
  return { request, isPending };
}

export function useSettleOption(optionAddress: Address, chainId?: number) {
  const { writeContract, isPending } = useWriteContract();
  const settle = async () => {
    if (READ_ONLY_EXPLORER_MODE) {
      toast.error("Settlement flows are disabled pending admin/oracle verification");
      return;
    }
    if (!chainId) return;
    writeContract(
      {
        address: optionAddress,
        abi: piggyOptionAbi,
        functionName: "settle",
        chainId,
      },
      {
        onSuccess: () => toast.success("Settle submitted"),
        onError: (err) => toast.error(err.message || "Settle failed"),
      }
    );
  };
  return { settle, isPending };
}

export function useSplitOption(optionAddress: Address, chainId?: number) {
  const { writeContract, isPending, data: hash } = useWriteContract();
  const split = async (splitAmount: bigint) => {
    if (READ_ONLY_EXPLORER_MODE) {
      toast.error("Write flows are disabled in read-only V1 explorer mode");
      return;
    }
    if (!chainId) return;
    writeContract(
      {
        address: optionAddress,
        abi: piggyOptionAbi,
        functionName: "split",
        args: [splitAmount],
        chainId,
      },
      {
        onSuccess: () => toast.success("Split submitted"),
        onError: (err) => toast.error(err.message || "Split failed"),
      }
    );
  };
  return { split, isPending, hash };
}

export function useReclaimCollateral(optionAddress: Address, chainId?: number) {
  const { writeContract, isPending } = useWriteContract();
  const reclaim = async () => {
    if (READ_ONLY_EXPLORER_MODE) {
      toast.error("Write flows are disabled in read-only V1 explorer mode");
      return;
    }
    if (!chainId) return;
    writeContract(
      {
        address: optionAddress,
        abi: piggyOptionAbi,
        functionName: "reclaimCollateral",
        chainId,
      },
      {
        onSuccess: () => toast.success("Reclaim submitted"),
        onError: (err) => toast.error(err.message || "Reclaim failed"),
      }
    );
  };
  return { reclaim, isPending };
}

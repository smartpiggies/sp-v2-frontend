import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { formatUnits } from "viem";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAmount(value: bigint, decimals = 18, maxFractionDigits = 6): string {
  const formatted = formatUnits(value, decimals);
  const num = parseFloat(formatted);
  return num.toLocaleString("en-US", {
    maximumFractionDigits: maxFractionDigits,
  });
}

export function formatAddress(address: string): string {
  if (!address || address.length < 10) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatTimestamp(seconds: bigint | number): string {
  const ms = typeof seconds === "bigint" ? Number(seconds) * 1000 : seconds * 1000;
  return new Date(ms).toLocaleString();
}

export function isExpired(expiryTime: bigint): boolean {
  return Date.now() > Number(expiryTime) * 1000;
}

export function timeRemaining(expiryTime: bigint): number {
  return Math.max(0, Number(expiryTime) * 1000 - Date.now());
}

export function formatDuration(ms: number): string {
  if (ms <= 0) return "Expired";
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d ${hours % 24}h`;
  if (hours > 0) return `${hours}h ${minutes % 60}m`;
  if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
  return `${seconds}s`;
}

export function getOptionStatus(
  hasBeenSettled: boolean,
  hasBeenCleared: boolean,
  expiryTime: bigint
): "active" | "expired" | "settled" | "cleared" {
  if (hasBeenSettled) return "settled";
  if (hasBeenCleared) return "cleared";
  if (isExpired(expiryTime)) return "expired";
  return "active";
}

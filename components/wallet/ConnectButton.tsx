"use client";

import { ConnectButton as RainbowConnectButton } from "@rainbow-me/rainbowkit";
import { walletConnectEnabled } from "@/lib/wagmi";

export function ConnectButton() {
  if (!walletConnectEnabled) {
    return (
      <span className="rounded-md border border-amber-500/40 px-3 py-2 text-xs text-amber-700 dark:text-amber-300">
        Wallet disabled: read-only explorer
      </span>
    );
  }

  return (
    <RainbowConnectButton
      showBalance={false}
      accountStatus="address"
      chainStatus="icon"
    />
  );
}

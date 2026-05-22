"use client";

import { useAccount } from "wagmi";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const TABS = ["Written", "Held", "Auctions"] as const;

export default function Portfolio() {
  const { isConnected, address } = useAccount();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Written");

  if (!isConnected) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-lg mb-4">Connect your wallet to view your portfolio</p>
        </Card>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center py-12 px-4">
      <h1 className="text-3xl font-bold mb-2">Portfolio</h1>
      <p className="text-sm text-muted-foreground mb-6">{address}</p>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {TABS.map((t) => (
          <Button
            key={t}
            variant={tab === t ? "default" : "outline"}
            onClick={() => setTab(t)}
          >
            {t}
          </Button>
        ))}
      </div>

      {/* Content */}
      <Card className="w-full max-w-4xl p-6">
        <p className="text-center text-muted-foreground py-12">
          No {tab.toLowerCase()} options found. This read-only V1 explorer will show
          indexed Arbitrum positions after backend indexing is wired.
        </p>
      </Card>
    </main>
  );
}

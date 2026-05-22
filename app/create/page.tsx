"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CHAINS, LIVE_CHAIN_KEYS } from "@/lib/chains";
import { ARBITRUM_ONE_V1_CONTRACTS } from "@/lib/contractRegistry";

const STEPS = ["Select Chain", "Option Type", "Parameters", "Review"];

const OPTION_TYPES = {
  direction: ["put", "call"] as const,
  style: ["european", "american"] as const,
  settlement: ["standard", "rfp"] as const,
};

export default function CreateOption() {
  const { isConnected } = useAccount();
  const liveChains = LIVE_CHAIN_KEYS.map((key) => CHAINS[key]);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    chainId: ARBITRUM_ONE_V1_CONTRACTS.chainId,
    direction: "put" as string,
    style: "european" as string,
    settlement: "standard" as string,
    underlying: "",
    strikePrice: "",
    expiry: "",
    collateralToken: "",
    collateralAmount: "",
  });

  const update = (key: string, value: string | number) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  if (!isConnected) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-lg mb-4">Connect your wallet to create an option</p>
        </Card>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center py-12 px-4">
      <h1 className="text-3xl font-bold mb-2">Create Option</h1>
      <p className="mb-6 max-w-2xl text-center text-sm text-muted-foreground">
        SmartPiggies is running as a read-only V1 explorer. Creating options,
        auctions, and settlement transactions are disabled pending admin and oracle verification.
      </p>

      {/* Step indicator */}
      <div className="flex gap-2 mb-8">
        {STEPS.map((s, i) => (
          <Badge key={s} variant={i === step ? "default" : "outline"}>
            {i + 1}. {s}
          </Badge>
        ))}
      </div>

      <Card className="w-full max-w-2xl p-6">
        {step === 0 && (
          <div className="space-y-4">
            <Label>Select Chain</Label>
            <div className="grid grid-cols-2 gap-3">
              {liveChains.map((chain) => (
                <button
                  key={chain.id}
                  onClick={() => update("chainId", chain.id)}
                  disabled
                  className={`p-4 rounded-lg border text-left transition-colors ${
                    form.chainId === chain.id
                      ? "border-primary bg-primary/5"
                      : "hover:bg-muted"
                  }`}
                >
                  <p className="font-medium">{chain.name}</p>
                  <p className="text-sm text-muted-foreground">
                    Chain ID: {chain.id}. Read-only explorer only.
                  </p>
                </button>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Polygon, Base, and Ethereum remain unavailable until their V1 addresses are verified.
            </p>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <Label className="mb-2 block">Direction</Label>
              <div className="flex gap-2">
                {OPTION_TYPES.direction.map((t) => (
                  <Button
                    key={t}
                    variant={form.direction === t ? "default" : "outline"}
                    onClick={() => update("direction", t)}
                    className="capitalize"
                  >
                    {t}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <Label className="mb-2 block">Exercise Style</Label>
              <div className="flex gap-2">
                {OPTION_TYPES.style.map((s) => (
                  <Button
                    key={s}
                    variant={form.style === s ? "default" : "outline"}
                    onClick={() => update("style", s)}
                    className="capitalize"
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <Label className="mb-2 block">Settlement Style</Label>
              <div className="flex gap-2">
                {OPTION_TYPES.settlement.map((s) => (
                  <Button
                    key={s}
                    variant={form.settlement === s ? "default" : "outline"}
                    onClick={() => update("settlement", s)}
                    className="capitalize"
                  >
                    {s === "rfp" ? "RFP" : s}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="underlying">Underlying Asset</Label>
              <Input
                id="underlying"
                placeholder="e.g. ETH, BTC, LINK"
                value={form.underlying}
                onChange={(e) => update("underlying", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="strike">Strike Price (USD)</Label>
              <Input
                id="strike"
                type="number"
                placeholder="3000"
                value={form.strikePrice}
                onChange={(e) => update("strikePrice", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="expiry">Expiry</Label>
              <Input
                id="expiry"
                type="datetime-local"
                value={form.expiry}
                onChange={(e) => update("expiry", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="collateralToken">Collateral Token Address</Label>
              <Input
                id="collateralToken"
                placeholder="0x..."
                value={form.collateralToken}
                onChange={(e) => update("collateralToken", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="collateralAmount">Collateral Amount</Label>
              <Input
                id="collateralAmount"
                type="number"
                placeholder="1000"
                value={form.collateralAmount}
                onChange={(e) => update("collateralAmount", e.target.value)}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-lg mb-4">Review</h3>
            {Object.entries({
              Chain: Object.values(CHAINS).find((c) => c.id === form.chainId)?.name,
              Type: `${form.direction.toUpperCase()} ${form.style}`,
              Settlement: form.settlement === "rfp" ? "RFP" : "Standard",
              Underlying: form.underlying || "—",
              "Strike Price": form.strikePrice ? `$${form.strikePrice}` : "—",
              Expiry: form.expiry || "—",
              "Collateral Token": form.collateralToken || "—",
              "Collateral Amount": form.collateralAmount || "—",
            }).map(([key, val]) => (
              <div key={key} className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">{key}</span>
                <span className="font-medium">{val}</span>
              </div>
            ))}
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
          >
            Back
          </Button>
          {step < 3 ? (
            <Button onClick={() => setStep((s) => Math.min(3, s + 1))}>
              Next
            </Button>
          ) : (
            <Button disabled>
              Write Flow Disabled
            </Button>
          )}
        </div>
      </Card>
    </main>
  );
}

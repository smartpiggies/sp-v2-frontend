"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ARBITRUM_ONE_V1_CONTRACTS } from "@/lib/contractRegistry";
import { CHAINS } from "@/lib/chains";

const STATS = [
  { label: "Mode", value: "Read-only" },
  { label: "Live Chain", value: "Arbitrum" },
  { label: "V1 Status", value: "Verify" },
];

export default function Home() {
  const chains = Object.values(CHAINS);
  const contracts = Object.entries(ARBITRUM_ONE_V1_CONTRACTS.contracts);
  const resolvers = Object.entries(ARBITRUM_ONE_V1_CONTRACTS.resolvers);

  return (
    <main className="flex min-h-screen flex-col items-center">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center py-24 px-4 text-center">
        <h1 className="text-5xl font-bold tracking-tight mb-4">
          SmartPiggies
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mb-8">
          Read-only V1 explorer for the confirmed Arbitrum One deployment.
          Write, auction, and settlement flows are disabled pending admin and oracle verification.
        </p>
        <div className="flex gap-4">
          <Link href="/explore">
            <Button size="lg">Explore V1</Button>
          </Link>
          <a
            href={`https://arbiscan.io/address/${ARBITRUM_ONE_V1_CONTRACTS.contracts.smartPiggies}`}
            target="_blank"
            rel="noreferrer"
          >
            <Button size="lg" variant="outline">SmartPiggies Contract</Button>
          </a>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl px-4 mb-16">
        {STATS.map((stat) => (
          <Card key={stat.label} className="p-6 text-center">
            <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
            <p className="text-3xl font-bold">{stat.value}</p>
          </Card>
        ))}
      </section>

      <section className="w-full max-w-5xl px-4 mb-16">
        <h2 className="mb-4 text-center text-lg font-semibold">Confirmed Arbitrum V1 Registry</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {[...contracts, ...resolvers].map(([name, address]) => (
            <a
              key={name}
              href={`https://arbiscan.io/address/${address}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border bg-card p-4 text-sm hover:bg-muted/40"
            >
              <p className="font-medium">{name}</p>
              <p className="mt-1 break-all font-mono text-xs text-muted-foreground">{address}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Supported Chains */}
      <section className="pb-24 text-center">
        <p className="text-sm text-muted-foreground mb-4">Chain Availability</p>
        <div className="flex flex-wrap justify-center gap-3 px-4">
          {chains.map((chain) => (
            <div
              key={chain.id}
              className="px-4 py-2 rounded-lg border bg-card text-card-foreground text-sm font-medium"
            >
              {chain.name}: {chain.status === "live" ? "Live explorer" : "Unavailable"}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

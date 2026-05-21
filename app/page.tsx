"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const STATS = [
  { label: "Total Options", value: "—" },
  { label: "Total Volume", value: "—" },
  { label: "Active Auctions", value: "—" },
];

const CHAINS = [
  { name: "Polygon", id: 137 },
  { name: "Arbitrum", id: 42161 },
  { name: "Base", id: 8453 },
  { name: "Ethereum", id: 1 },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center py-24 px-4 text-center">
        <h1 className="text-5xl font-bold tracking-tight mb-4">
          SmartPiggies
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mb-8">
          Peer-to-peer OTC cash-settled options on any EVM chain.
          Create, auction, and settle options with on-chain transparency.
        </p>
        <div className="flex gap-4">
          <Link href="/create">
            <Button size="lg">Create Option</Button>
          </Link>
          <Link href="/explore">
            <Button size="lg" variant="outline">
              Explore Options
            </Button>
          </Link>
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

      {/* Supported Chains */}
      <section className="pb-24 text-center">
        <p className="text-sm text-muted-foreground mb-4">Supported Chains</p>
        <div className="flex gap-8 items-center">
          {CHAINS.map((chain) => (
            <div
              key={chain.id}
              className="px-4 py-2 rounded-lg border bg-card text-card-foreground text-sm font-medium"
            >
              {chain.name}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

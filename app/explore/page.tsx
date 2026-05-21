"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const DEMO_OPTIONS = [
  {
    id: "137:0xabc:1",
    chain: "Polygon",
    type: "PUT",
    style: "European",
    underlying: "ETH",
    strike: "$3,000",
    expiry: "2026-06-30",
    collateral: "1,000 USDC",
    status: "Active",
  },
  {
    id: "42161:0xdef:2",
    chain: "Arbitrum",
    type: "CALL",
    style: "American",
    underlying: "BTC",
    strike: "$70,000",
    expiry: "2026-07-15",
    collateral: "0.5 WBTC",
    status: "Active",
  },
];

export default function Explore() {
  const [chainFilter, setChainFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const filtered = DEMO_OPTIONS.filter((o) => {
    if (chainFilter !== "all" && o.chain !== chainFilter) return false;
    if (typeFilter !== "all" && o.type !== typeFilter) return false;
    return true;
  });

  return (
    <main className="flex min-h-screen flex-col items-center py-12 px-4">
      <h1 className="text-3xl font-bold mb-6">Explore Options</h1>

      {/* Filters */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <div className="flex gap-1">
          {["all", "Polygon", "Arbitrum", "Base", "Ethereum"].map((c) => (
            <Button
              key={c}
              size="sm"
              variant={chainFilter === c ? "default" : "outline"}
              onClick={() => setChainFilter(c)}
            >
              {c === "all" ? "All Chains" : c}
            </Button>
          ))}
        </div>
        <div className="flex gap-1">
          {["all", "PUT", "CALL"].map((t) => (
            <Button
              key={t}
              size="sm"
              variant={typeFilter === t ? "default" : "outline"}
              onClick={() => setTypeFilter(t)}
            >
              {t === "all" ? "All Types" : t}
            </Button>
          ))}
        </div>
      </div>

      {/* Table */}
      <Card className="w-full max-w-5xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left p-3 text-sm font-medium">Chain</th>
                <th className="text-left p-3 text-sm font-medium">Type</th>
                <th className="text-left p-3 text-sm font-medium">Underlying</th>
                <th className="text-left p-3 text-sm font-medium">Strike</th>
                <th className="text-left p-3 text-sm font-medium">Expiry</th>
                <th className="text-left p-3 text-sm font-medium">Collateral</th>
                <th className="text-left p-3 text-sm font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((opt) => (
                <tr key={opt.id} className="border-b hover:bg-muted/30">
                  <td className="p-3">
                    <Link href={`/option/${opt.id}`} className="hover:underline">
                      {opt.chain}
                    </Link>
                  </td>
                  <td className="p-3">
                    <Badge variant={opt.type === "PUT" ? "destructive" : "default"}>
                      {opt.type}
                    </Badge>
                  </td>
                  <td className="p-3">{opt.underlying}</td>
                  <td className="p-3">{opt.strike}</td>
                  <td className="p-3">{opt.expiry}</td>
                  <td className="p-3">{opt.collateral}</td>
                  <td className="p-3">
                    <Badge variant="outline">{opt.status}</Badge>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-muted-foreground">
                    No options found. Contracts not deployed yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </main>
  );
}

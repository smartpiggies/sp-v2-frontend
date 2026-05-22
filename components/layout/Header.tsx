"use client";

import Link from "next/link";
import { ConnectButton } from "@/components/wallet/ConnectButton";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              SP
            </span>
            SmartPiggies
          </Link>
          <nav className="hidden items-center gap-4 text-sm font-medium md:flex">
            <Link href="/explore" className="transition-colors hover:text-foreground/80 text-foreground/60">
              Explore
            </Link>
            <Link href="/create" className="transition-colors hover:text-foreground/80 text-foreground/60">
              Create Disabled
            </Link>
            <Link href="/portfolio" className="transition-colors hover:text-foreground/80 text-foreground/60">
              Portfolio
            </Link>
          </nav>
        </div>
        <ConnectButton />
      </div>
    </header>
  );
}

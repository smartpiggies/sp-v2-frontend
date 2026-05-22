"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} SmartPiggies. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link href="/explore" className="hover:underline">
            Explore
          </Link>
          <Link href="/create" className="hover:underline">
            Create Disabled
          </Link>
          <Link href="/portfolio" className="hover:underline">
            Portfolio
          </Link>
        </div>
      </div>
    </footer>
  );
}

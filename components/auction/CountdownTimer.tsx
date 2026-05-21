"use client";

import { useState, useEffect } from "react";
import { formatDuration, timeRemaining } from "@/lib/utils";

interface CountdownTimerProps {
  expiryTime: bigint;
}

export function CountdownTimer({ expiryTime }: CountdownTimerProps) {
  const [remaining, setRemaining] = useState(timeRemaining(expiryTime));

  useEffect(() => {
    const timer = setInterval(() => {
      setRemaining(timeRemaining(expiryTime));
    }, 1000);
    return () => clearInterval(timer);
  }, [expiryTime]);

  return (
    <span className="font-mono text-sm">
      {formatDuration(remaining)}
    </span>
  );
}

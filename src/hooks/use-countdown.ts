"use client";

import { useEffect, useState } from "react";

interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

function diffToParts(target: number): Omit<Countdown, "isExpired"> {
  let diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / 86_400_000);
  diff -= days * 86_400_000;
  const hours = Math.floor(diff / 3_600_000);
  diff -= hours * 3_600_000;
  const minutes = Math.floor(diff / 60_000);
  diff -= minutes * 60_000;
  const seconds = Math.floor(diff / 1000);
  return { days, hours, minutes, seconds };
}

export function useCountdown(target: number | Date): Countdown {
  const targetMs = typeof target === "number" ? target : target.getTime();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const parts = diffToParts(targetMs);
  return { ...parts, isExpired: targetMs - now <= 0 };
}

/** Standard flash-sale countdown: ends at midnight. */
export function useFlashSaleCountdown(): Countdown {
  const [end, setEnd] = useState(() => {
    const d = new Date();
    d.setHours(23, 59, 59, 999);
    return d;
  });

  void setEnd;

  return useCountdown(end);
}

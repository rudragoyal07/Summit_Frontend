"use client";

import { useEffect, useState } from "react";
import { fetchUnstopStats, type UnstopEventStat } from "@/lib/api";

let cachedStats: Record<string, UnstopEventStat> | null = null;
let inflight: Promise<Record<string, UnstopEventStat>> | null = null;

export function formatRegistrationCount(count: number): string {
  return count.toLocaleString("en-IN");
}

export function useUnstopStats(): Record<string, UnstopEventStat> {
  const [stats, setStats] = useState<Record<string, UnstopEventStat>>(cachedStats ?? {});

  useEffect(() => {
    if (cachedStats) {
      setStats(cachedStats);
      return;
    }
    let active = true;
    if (!inflight) {
      inflight = fetchUnstopStats().then((data) => {
        if (Object.keys(data).length > 0) cachedStats = data;
        inflight = null;
        return data;
      });
    }
    void inflight.then((data) => {
      if (active && Object.keys(data).length > 0) {
        setStats(data);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return stats;
}

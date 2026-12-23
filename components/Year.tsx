"use client";
import { useEffect, useState } from "react";
/** Keeps the copyright year right even if the site hasn't been redeployed. */
export function Year({ initial }: { initial: number }) {
  const [y, set] = useState(initial);
  useEffect(() => set(new Date().getFullYear()), []);
  return <>{y}</>;
}

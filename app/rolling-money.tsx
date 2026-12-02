"use client";

import { useCountUp } from "../lib/use-count-up";

/** An EGP amount that rolls to its new value. Small "EGP", big digits, small cents. */
export function RollingMoney({ value, className }: { value: number; className?: string }) {
  const target = Math.abs(value);
  const shown = useCountUp(target);
  const hasCents = Math.round(target * 100) % 100 !== 0;
  const [whole, cents] = shown.toFixed(2).split(".");
  return (
    <span className={`rolling-money ${className ?? ""}`}>
      <span className="rm-cur">EGP</span>
      <span className="rm-whole">{Number(whole).toLocaleString("en")}</span>
      {hasCents && <span className="rm-cents">.{cents}</span>}
    </span>
  );
}

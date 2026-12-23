"use client";

import { useState } from "react";
import Champions from "./Champions";
import UrbsChampions from "./Urbs";
import Glory from "./Glory";

const TABS = [
  ["champions", "Champions"],
  ["urbs", "Urbs champions"],
  ["glory", "Glory ranking"],
] as const;

export default function Hall() {
  const [tab, setTab] = useState<(typeof TABS)[number][0]>("champions");
  return (
    <div className="mt-8">
      <div role="tablist" className="flex flex-wrap gap-2 border-b border-foreground/10 pb-3">
        {TABS.map(([k, label]) => (
          <button
            key={k}
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={
              "rounded-full border px-4 py-1.5 text-sm " +
              (tab === k
                ? "border-foreground bg-foreground text-background"
                : "border-foreground/20 text-foreground/70 hover:text-foreground")
            }
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "champions" && <Champions />}
      {tab === "urbs" && <UrbsChampions />}
      {tab === "glory" && <Glory />}
    </div>
  );
}

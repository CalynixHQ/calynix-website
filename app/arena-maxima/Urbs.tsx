"use client";

import { useEffect, useState } from "react";

const URL_ =
  "https://arena-maxima-relay.arena-maxima-relay.workers.dev/urbs";

type Urbs = {
  anno: number;
  week: number;
  city: string;
  gladiator: string;
  ludus: string | null;
};

function roman(n: number): string {
  const map: [number, string][] = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
    [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];
  let out = "";
  for (const [v, s] of map) {
    while (n >= v) {
      out += s;
      n -= v;
    }
  }
  return out || String(n);
}

export default function UrbsChampions() {
  const [state, setState] = useState<
    { kind: "loading" } | { kind: "error" } | { kind: "ok"; list: Urbs[] }
  >({ kind: "loading" });

  useEffect(() => {
    const ctl = new AbortController();
    fetch(URL_, { signal: ctl.signal })
      .then((r) => r.json())
      .then((d) =>
        d && d.ok && Array.isArray(d.urbs)
          ? setState({ kind: "ok", list: d.urbs as Urbs[] })
          : setState({ kind: "error" }),
      )
      .catch((e) => {
        if (e?.name !== "AbortError") setState({ kind: "error" });
      });
    return () => ctl.abort();
  }, []);

  if (state.kind === "loading")
    return <p className="mt-8 text-foreground/60">Loading the champions…</p>;
  if (state.kind === "error")
    return (
      <p className="mt-8 text-foreground/60">
        The list could not be loaded right now. Please try again later.
      </p>
    );
  if (state.list.length === 0)
    return (
      <p className="mt-8 text-lg text-foreground/70">
        The first Urbs champions are crowned in January.
      </p>
    );

  // newest first; one block per game week, with the sixteen cities
  const weeks: { key: string; label: string; rows: Urbs[] }[] = [];
  for (const u of state.list) {
    const key = `${u.anno}-${u.week}`;
    let w = weeks.find((x) => x.key === key);
    if (!w) {
      w = { key, label: `Anno ${roman(u.anno)}, week ${u.week}`, rows: [] };
      weeks.push(w);
    }
    w.rows.push(u);
  }

  return (
    <div className="mt-6">
      <p className="text-sm text-foreground/60">
        Every Saturday, the champion of each of the sixteen cities of Italia is
        crowned.
      </p>
      {weeks.map((w) => (
        <section key={w.key} className="mt-8">
          <h3 className="text-xl font-semibold">{w.label}</h3>
          <ul className="mt-2 divide-y divide-foreground/10">
            {[...w.rows]
              .sort((a, b) => a.city.localeCompare(b.city))
              .map((u, i) => (
                <li
                  key={`${w.key}-${u.city}-${i}`}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3"
                >
                  <span>
                    <span className="font-semibold text-foreground">
                      {u.gladiator}
                    </span>
                    {u.ludus && (
                      <span className="text-foreground/60"> · {u.ludus}</span>
                    )}
                  </span>
                  <span className="text-sm text-foreground/60">{u.city}</span>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

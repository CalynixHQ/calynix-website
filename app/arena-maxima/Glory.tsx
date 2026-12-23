"use client";

import { useEffect, useState } from "react";

const URL_ =
  "https://arena-maxima-relay.arena-maxima-relay.workers.dev/glory";

const MEDALS = [
  ["year", "Victor Victorum (year)"],
  ["month", "Victor Mensis (month)"],
  ["maxima", "Arena Maxima (Rome)"],
  ["city", "Urbs (city)"],
  ["town", "Oppidum (town)"],
] as const;

type Row = {
  gladiator: string;
  ludus: string | null;
  glory: number;
  wins: number;
  lost: number;
  rate: number;
  medals: Record<string, number>;
  title: string;
  top: { medal: string; count: number } | null;
};

export default function Glory() {
  const [state, setState] = useState<
    { kind: "loading" } | { kind: "error" } | { kind: "ok"; list: Row[] }
  >({ kind: "loading" });

  useEffect(() => {
    const ctl = new AbortController();
    fetch(URL_, { signal: ctl.signal })
      .then((r) => r.json())
      .then((d) =>
        d && d.ok && Array.isArray(d.glory)
          ? setState({ kind: "ok", list: d.glory as Row[] })
          : setState({ kind: "error" }),
      )
      .catch((e) => {
        if (e?.name !== "AbortError") setState({ kind: "error" });
      });
    return () => ctl.abort();
  }, []);

  if (state.kind === "loading")
    return <p className="mt-8 text-foreground/60">Loading the ranking…</p>;
  if (state.kind === "error")
    return (
      <p className="mt-8 text-foreground/60">
        The ranking could not be loaded right now. Please try again later.
      </p>
    );
  if (state.list.length === 0)
    return (
      <p className="mt-8 text-lg text-foreground/70">
        The Glory ranking starts with the first fights in January.
      </p>
    );

  return (
    <div className="mt-6">
      <p className="text-sm text-foreground/60">
        Glory is 10 for every win, and 50, 150, 500, 1000 and 3000 for each town,
        city, Rome, month and year medal. The top 100 gladiators.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="text-foreground/60">
            <tr className="border-b border-foreground/10">
              <th className="py-2 pr-3 font-medium">#</th>
              <th className="py-2 pr-3 font-medium">Gladiator</th>
              <th className="py-2 pr-3 font-medium">Glory</th>
              <th className="py-2 pr-3 font-medium">Top title</th>
              <th className="py-2 pr-3 font-medium">Medals</th>
              <th className="py-2 pr-3 font-medium">Won</th>
              <th className="py-2 pr-3 font-medium">Lost</th>
              <th className="py-2 font-medium">Win rate</th>
            </tr>
          </thead>
          <tbody>
            {state.list.map((r, i) => (
              <tr
                key={`${r.gladiator}-${r.ludus}-${i}`}
                className="border-b border-foreground/10 align-middle"
              >
                <td className="py-3 pr-3 text-foreground/60">{i + 1}</td>
                <td className="py-3 pr-3">
                  <span className="font-semibold text-foreground">
                    {r.gladiator}
                  </span>
                  {r.ludus && (
                    <span className="block text-foreground/60">{r.ludus}</span>
                  )}
                </td>
                <td className="py-3 pr-3 font-semibold">{r.glory}</td>
                <td className="py-3 pr-3">
                  {r.title}
                  {r.top && r.top.count > 1 && (
                    <span className="text-foreground/60"> ×{r.top.count}</span>
                  )}
                </td>
                <td className="py-3 pr-3">
                  <span className="flex flex-wrap items-center gap-2">
                    {MEDALS.filter(([k]) => r.medals[k] > 0).map(([k, label]) => (
                      <span
                        key={k}
                        className="inline-flex items-center gap-1"
                        title={label}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`/games/arena-maxima/medals/${k}.webp`}
                          alt={label}
                          width={28}
                          height={28}
                          className="h-7 w-7"
                        />
                        <span className="text-foreground/70">
                          ×{r.medals[k]}
                        </span>
                      </span>
                    ))}
                    {MEDALS.every(([k]) => !(r.medals[k] > 0)) && (
                      <span className="text-foreground/40">none yet</span>
                    )}
                  </span>
                </td>
                <td className="py-3 pr-3">{r.wins}</td>
                <td className="py-3 pr-3">{r.lost}</td>
                <td className="py-3">{r.rate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

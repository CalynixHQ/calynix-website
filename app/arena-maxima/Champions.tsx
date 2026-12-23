"use client";

import { useEffect, useState } from "react";

const CHAMPIONS_URL =
  "https://arena-maxima-relay.arena-maxima-relay.workers.dev/champions";

type Champion = {
  title: "week" | "month" | "year";
  anno: number;
  week?: number;
  month?: number;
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

function when(c: Champion): string {
  const anno = `Anno ${roman(c.anno)}`;
  if (c.title === "week") return `${anno}, week ${c.week}`;
  if (c.title === "month") return `${anno}, month ${c.month}`;
  return anno;
}

function Row({ c }: { c: Champion }) {
  return (
    <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
      <span>
        <span className="font-semibold text-foreground">{c.gladiator}</span>
        {c.ludus && (
          <span className="text-foreground/60"> · {c.ludus}</span>
        )}
      </span>
      <span className="text-sm text-foreground/60">{when(c)}</span>
    </li>
  );
}

function Section({
  title,
  note,
  items,
}: {
  title: string;
  note: string;
  items: Champion[];
}) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-foreground/60">{note}</p>
      {items.length === 0 ? (
        <p className="mt-4 text-foreground/60">None yet.</p>
      ) : (
        <ul className="mt-3 divide-y divide-foreground/10">
          {items.map((c, i) => (
            <Row key={`${c.title}-${c.anno}-${c.month ?? ""}-${c.week ?? ""}-${i}`} c={c} />
          ))}
        </ul>
      )}
    </section>
  );
}

export default function Champions() {
  const [state, setState] = useState<
    | { kind: "loading" }
    | { kind: "error" }
    | { kind: "ok"; list: Champion[] }
  >({ kind: "loading" });

  useEffect(() => {
    const ctl = new AbortController();
    fetch(CHAMPIONS_URL, { signal: ctl.signal })
      .then((r) => r.json())
      .then((d) => {
        if (d && d.ok && Array.isArray(d.champions)) {
          setState({ kind: "ok", list: d.champions as Champion[] });
        } else {
          setState({ kind: "error" });
        }
      })
      .catch((e) => {
        if (e?.name !== "AbortError") setState({ kind: "error" });
      });
    return () => ctl.abort();
  }, []);

  if (state.kind === "loading") {
    return <p className="mt-10 text-foreground/60">Loading the champions…</p>;
  }
  if (state.kind === "error") {
    return (
      <p className="mt-10 text-foreground/60">
        The champions could not be loaded right now. Please try again later.
      </p>
    );
  }
  if (state.list.length === 0) {
    return (
      <p className="mt-10 text-lg text-foreground/70">
        The first champions are crowned in January.
      </p>
    );
  }

  const year = state.list.filter((c) => c.title === "year");
  const month = state.list.filter((c) => c.title === "month");
  const week = state.list.filter((c) => c.title === "week");

  return (
    <>
      <Section
        title="Victor Victorum"
        note="The champion of champions: one a year."
        items={year}
      />
      <Section
        title="Victor Mensis"
        note="The champion of each month: twelve a year."
        items={month}
      />
      <Section
        title="Victor Romae"
        note="The champion of Rome, crowned every week."
        items={week}
      />
    </>
  );
}

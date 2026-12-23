import Link from "next/link";
import Champions from "./Champions";

export const metadata = {
  title: "Arena Maxima: Hall of Champions — Calynix",
  description:
    "The champions of the Games of Glory, the online league of Arena Maxima: Champion of Rome.",
};

export default function ArenaMaximaHall() {
  return (
    <div className="container-page py-16">
      <article className="max-w-3xl">
        <Link
          href="/games/arena-maxima"
          className="text-sm text-foreground/60 hover:text-foreground"
        >
          ← Arena Maxima: Champion of Rome
        </Link>
        <h1 className="mt-4 text-4xl font-bold tracking-tight">
          Hall of Champions
        </h1>
        <p className="mt-4 text-foreground/80">
          The champions of the Games of Glory, the online league of Arena
          Maxima. Every week the best gladiators climb from their town to the
          city and on to Rome. Each Anno (year) has one Victor Victorum, twelve
          monthly champions and a champion of Rome every week.
        </p>

        <Champions />

        <p className="mt-12 text-sm text-foreground/60">
          Only the gladiator name and ludus name that players choose are shown
          here. No account, device or player numbers are ever published.{" "}
          <Link href="/arena-maxima/privacy" className="underline">
            Privacy policy
          </Link>
        </p>
      </article>
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { games, getGame } from "../games";

// Only the known game slugs are valid; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/games/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) return {};
  const description =
    game.description.length > 0
      ? game.description[0]
      : game.summary || game.tagline;
  return {
    title: `${game.name} — Calynix Games`,
    description,
    alternates: { canonical: `https://calynix.com/games/${slug}` },
    openGraph: {
      title: `${game.name} — ${game.tagline}`,
      description,
      url: `https://calynix.com/games/${slug}`,
      siteName: "Calynix",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: `${game.name} — ${game.tagline}`,
      description,
    },
  };
}

export default async function GameDetail({
  params,
}: PageProps<"/games/[slug]">) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) notFound();

  return (
    <div className="py-8">
      <section className="container-page pt-12 pb-8">
        <Link
          href="/games"
          className="text-sm text-foreground/60 hover:text-foreground"
        >
          ← All games
        </Link>
        <div className="mt-6 flex items-center gap-4 sm:gap-5">
          {game.icon && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={game.icon}
              alt={`${game.name} app icon`}
              width={80}
              height={80}
              className="h-16 w-16 flex-none rounded-2xl border border-foreground/10 sm:h-20 sm:w-20"
            />
          )}
          <div className="flex flex-1 items-baseline justify-between gap-3">
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight">
              {game.name}
            </h1>
            <span className="text-xs uppercase tracking-wide text-foreground/50">
              {game.platform}
            </span>
          </div>
        </div>
        <p className="mt-4 text-lg sm:text-xl text-foreground/70 max-w-2xl">
          {game.tagline}
        </p>
        <span className="mt-4 inline-block text-xs uppercase tracking-wide text-foreground/50">
          {game.status}
        </span>
        {game.storeUrl && (
          <div className="mt-6">
            <a
              href={game.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg border border-foreground/20 px-5 py-2 text-sm font-medium hover:border-foreground/40 transition-colors"
            >
              View on the App Store →
            </a>
          </div>
        )}
      </section>

      <section className="container-page pb-12 space-y-4 text-foreground/80">
        {game.description.map((para, i) => (
          <p key={i} className="max-w-2xl">
            {para}
          </p>
        ))}
      </section>

      {game.screenshots.length > 0 && (
        <section className="container-page pb-16">
          <h2 className="text-2xl font-semibold mb-6">Screenshots</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
            {game.screenshots.map((shot) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                width={750}
                height={1626}
                loading="lazy"
                className="h-[480px] w-auto flex-none rounded-xl border border-foreground/10 snap-start"
              />
            ))}
          </div>
        </section>
      )}

      {(game.privacyUrl || game.termsUrl || game.supportUrl) && (
        <section className="container-page pb-4">
          <h2 className="text-2xl font-semibold mb-4">Legal</h2>
          <ul className="space-y-2 text-foreground/70">
            {game.privacyUrl && (
              <li>
                <Link
                  href={game.privacyUrl}
                  className="underline hover:no-underline"
                >
                  Privacy Policy
                </Link>
              </li>
            )}
            {game.termsUrl && (
              <li>
                <Link
                  href={game.termsUrl}
                  className="underline hover:no-underline"
                >
                  Terms of Service
                </Link>
              </li>
            )}
            {game.supportUrl && (
              <li>
                <Link
                  href={game.supportUrl}
                  className="underline hover:no-underline"
                >
                  Support
                </Link>
              </li>
            )}
          </ul>
        </section>
      )}

      {game.championsUrl && (
        <section className="container-page pb-4">
          <h2 className="text-2xl font-semibold mb-4">Hall of Champions</h2>
          <p className="text-foreground/70">
            See who has won the Games of Glory.{" "}
            <Link
              href={game.championsUrl}
              className="underline hover:no-underline"
            >
              Open the Hall of Champions
            </Link>
          </p>
        </section>
      )}

      <section className="container-page py-12 border-t border-foreground/10">
        <p className="text-foreground/70">
          Press and partnership enquiries:{" "}
          <a
            href="mailto:info@calynix.com"
            className="underline hover:no-underline"
          >
            info@calynix.com
          </a>
        </p>
      </section>
    </div>
  );
}

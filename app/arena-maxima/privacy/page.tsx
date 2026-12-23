export const metadata = {
  title: "Arena Maxima Privacy Policy — Calynix",
  description:
    "Privacy policy for Arena Maxima: Champion of Rome, a gladiator game published by Calynix Ltd.",
};

export default function ArenaMaximaPrivacy() {
  return (
    <div className="container-page py-16">
      <article className="max-w-3xl prose prose-neutral dark:prose-invert">
        <h1 className="text-4xl font-bold tracking-tight">
          Privacy Policy — Arena Maxima: Champion of Rome
        </h1>
        <p className="text-sm text-foreground/60 mt-2">
          Last updated: 23 December 2026 · Published by Calynix Ltd (company
          number 17245007, United Kingdom)
        </p>

        <section className="mt-8 space-y-4 text-foreground/80">
          <p>
            Arena Maxima: Champion of Rome (&ldquo;the game&rdquo;) is published
            by Calynix Ltd (&ldquo;we&rdquo;, &ldquo;us&rdquo;). This policy
            explains what the game handles and how.
          </p>

          <p>
            The game has <strong>no advertising, no analytics and no
            tracking</strong>. The career, campaign and tournaments work
            offline and send nothing.
          </p>

          <h2 className="text-xl font-semibold mt-8">On your device</h2>
          <p>
            Your progress and settings are stored on your device. Deleting the
            app deletes your progress. Your Aurei wallet and a random device ID
            are kept in the device&rsquo;s secure store (Keychain) and may
            remain after deletion, so that the free starting Aurei are given
            only once.
          </p>

          <h2 className="text-xl font-semibold mt-8">
            Online play and the Games of Glory
          </h2>
          <p>
            Online fights pass through our server, hosted by Cloudflare, which
            sends your moves and chosen gladiator to your opponent.
          </p>
          <p>
            If you enter the Games of Glory (the online league), our server
            also keeps:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>your Game Center player ID and the random device ID;</li>
            <li>your online Aurei balance;</li>
            <li>the ID numbers of your online purchases;</li>
            <li>your entries, fights and prizes;</li>
            <li>
              the gladiator, ludus and dominus names you choose from the
              game&rsquo;s lists (these names are shown to other players in the
              rankings).
            </li>
          </ul>
          <p>
            We use these only to run the games, pay prizes and stop cheating.
            We do <strong>not</strong> receive your name, email address or
            payment card details: Apple handles all payments.
          </p>

          <h2 className="text-xl font-semibold mt-8">Deleting your record</h2>
          <p>
            To ask for your Games of Glory record to be deleted, write to{" "}
            <a href="mailto:info@calynix.com" className="underline">
              info@calynix.com
            </a>
            . Deleting it also removes any unused online Aurei.
          </p>

          <h2 className="text-xl font-semibold mt-8">Sharing pictures</h2>
          <p>
            If you use the Share button, your device opens its own share sheet,
            and the picture goes only where you choose to send it.
          </p>

          <h2 className="text-xl font-semibold mt-8">Children</h2>
          <p>
            The game is not directed at children under 13. If this policy
            changes, the new version will appear on this page.
          </p>

          <h2 className="text-xl font-semibold mt-8">Contact</h2>
          <p>
            Questions about this policy? Contact Calynix Ltd at{" "}
            <a href="mailto:info@calynix.com" className="underline">
              info@calynix.com
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}

import Link from "next/link";

export const metadata = {
  title: "Arena Maxima Support — Calynix",
  description:
    "Help for Arena Maxima: Champion of Rome, and how to contact Calynix Ltd.",
};

const faqs = [
  {
    q: "How do I block?",
    a: "Raise the shield at the same height as the attack: high or low. Kneeling and jumping can also evade the matching blow.",
  },
  {
    q: "How do special moves work?",
    a: "Open How to play in the main menu.",
  },
  {
    q: "Can I move my progress to another phone?",
    a: "Progress is stored only on your device. There is no account to move it between phones.",
  },
  {
    q: "What are Aurei?",
    a: "Aurei pay the entry fee for tournaments. You start with free Aurei. You can also buy more in the Aurei shop. Aurei never make a fighter stronger. Strength comes from training and from winning.",
  },
  {
    q: "What does “Unlock forever” do?",
    a: "It removes every entry fee, online and offline, for good. You can restore it on a new phone from the Aurei shop with Restore Purchases.",
  },
  {
    q: "When does the online league (Games of Glory) open?",
    a: "The online world opens on Monday 4 January 2027, as Anno I. The offline game is available from the first day.",
  },
  {
    q: "How do I delete my online record?",
    a: "Write to info@calynix.com. We will delete your Games of Glory record, including any unused online Aurei.",
  },
  {
    q: "The sound is missing.",
    a: "Check the music and sound switches in Settings, and the phone's volume and silent switch.",
  },
];

export default function ArenaMaximaSupport() {
  return (
    <div className="container-page py-16">
      <article className="max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight">
          Arena Maxima support
        </h1>
        <p className="mt-4 text-foreground/80">
          Problems, ideas or questions: write to{" "}
          <a href="mailto:info@calynix.com" className="underline">
            info@calynix.com
          </a>
          . Please tell us your device and what happened.
        </p>

        <h2 className="text-xl font-semibold mt-10">Common questions</h2>
        <dl className="mt-4 space-y-5 text-foreground/80">
          {faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-foreground">{f.q}</dt>
              <dd className="mt-1">{f.a}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-10 text-sm text-foreground/60">
          <Link href="/arena-maxima/privacy" className="underline">
            Privacy policy
          </Link>
        </p>
      </article>
    </div>
  );
}

export type Screenshot = { src: string; alt: string };
export type NameParts = { prefix: string; suffix: string; color: string };

export type Game = {
  slug: string;
  name: string;
  nameParts?: NameParts;
  tagline: string;
  href?: string;
  icon?: string;
  summary: string;
  description: string[];
  platform: string;
  status: string;
  storeUrl?: string;
  screenshots: Screenshot[];
  privacyUrl?: string;
  termsUrl?: string;
  supportUrl?: string;
  championsUrl?: string;
  accent?: string;
};

// Games color: fuchsia #E879F9 — prefix is fuchsia, LYN is white
const F = "#E879F9";

export const games: Game[] = [
  {
    slug: "fibby",
    name: "Fibby",
    tagline: "A single-player Fibonacci number puzzle.",
    href: "/fibby",
    icon: "/games/fibby/icon.webp",
    summary: "Chase high scores across multiple board sizes, with global Game Center leaderboards.",
    description: [
      "Fibby is a single-player number puzzle built around the Fibonacci sequence. Place and combine numbers on the board to climb the chain — quick to pick up, hard to put down.",
      "Play across three board sizes for shorter or longer sessions, and push for the top of the global Game Center leaderboards. It's free, privacy-friendly, and needs no account: your progress stays on your device.",
    ],
    platform: "iPhone & iPad",
    storeUrl: "https://apps.apple.com/app/fibby-fibonacci-game/id6775974954",
    status: "Available on the App Store",
    screenshots: [
      { src: "/games/fibby/01-intro.webp", alt: "Fibby intro screen" },
      { src: "/games/fibby/02-modes.webp", alt: "Fibby board size selection" },
      { src: "/games/fibby/03-board.webp", alt: "A Fibby game board" },
      { src: "/games/fibby/04-gameplay.webp", alt: "Fibby gameplay in progress" },
    ],
    privacyUrl: "/fibby/privacy",
    termsUrl: "/fibby/terms",
    supportUrl: "/support#fibby",
  },
  {
    slug: "reveal",
    name: "Reveal",
    tagline: "A detective game of cases and daily challenges.",
    href: "/reveal",
    icon: "/games/reveal/icon.webp",
    summary: "Work through case files, solve daily challenges, and uncover the story.",
    description: [
      "Reveal is a detective game built around case files and daily challenges. Read the evidence, follow the leads, and crack each case.",
      "Pick up a new mystery each day, build your detective profile as you go, and play at your own pace — it's privacy-friendly and needs no account, with your progress kept on your device.",
      "Available in English, German, French, Italian, Spanish, and Turkish.",
    ],
    platform: "iPhone & iPad",
    storeUrl: "https://apps.apple.com/app/id6776199155",
    status: "Available on the App Store",
    screenshots: [
      { src: "/games/reveal/01-home.webp", alt: "Reveal home screen" },
      { src: "/games/reveal/02-gameplay.webp", alt: "Reveal gameplay in progress" },
      { src: "/games/reveal/03-cards.webp", alt: "Reveal evidence cards" },
      { src: "/games/reveal/04-story.webp", alt: "A Reveal case story" },
      { src: "/games/reveal/05-daily.webp", alt: "Reveal daily challenge" },
    ],
    privacyUrl: "/reveal/privacy",
    termsUrl: "/reveal/terms",
    supportUrl: "/support#reveal",
  },
  {
    slug: "battlyn",
    name: "Battlyn",
    nameParts: { prefix: "BATT", suffix: "LYN", color: "#C2410C" },
    accent: "#C2410C",
    tagline: "Swords & spears strategy",
    href: "/battlyn",
    icon: "/battlyn/icon.webp",
    summary: "Claim lands, plan your formation and win five levels in blind, 7-minute wars across twelve maps.",
    description: [
      "Battlyn is a single-player strategy war game. Every war lasts 40 turns or 7 minutes, and the highest score wins. Claim free lands, scout your rival, and attack when you are ready.",
      "Choose the weapon for every rank, send more men to the levels that matter, and win duels with your champion. No sign-in, no ads: your progress stays on your device.",
    ],
    platform: "iPhone & iPad",
    status: "Coming soon",
    screenshots: [
      { src: "/battlyn/01.webp", alt: "Battlyn main menu" },
      { src: "/battlyn/02.webp", alt: "A Battlyn land card" },
      { src: "/battlyn/03.webp", alt: "Planning a formation in Battlyn" },
      { src: "/battlyn/04.webp", alt: "A Battlyn champion duel" },
      { src: "/battlyn/05.webp", alt: "A Battlyn battle in progress" },
      { src: "/battlyn/06.webp", alt: "The Battlyn world map" },
    ],
    privacyUrl: "/battlyn/privacy",
    termsUrl: "/battlyn/terms",
    supportUrl: "/support#battlyn",
  },
  {
    slug: "wordlyn",
    name: "Wordlyn",
    nameParts: { prefix: "WORD", suffix: "LYN", color: F },
    tagline: "A daily word puzzle with a Calynix twist.",
    summary: "Six attempts to guess the hidden word — new puzzle every day, clean design, no account needed.",
    description: [],
    platform: "iPhone & iPad",
    status: "Coming soon",
    screenshots: [],
  },
  {
    slug: "bloclyn",
    name: "Bloclyn",
    nameParts: { prefix: "BLOC", suffix: "LYN", color: F },
    tagline: "A 10x10 block puzzle that reveals a hidden picture.",
    href: "/games/bloclyn",
    icon: "/games/bloclyn/icon.webp",
    summary: "Clear rows and columns to uncover the image hidden underneath the board — a new one every level.",
    description: [
      "Bloclyn is a classic block-blast puzzle with a twist: every level hides a picture underneath the 10x10 board. Drag pieces from the tray, complete a row or column to clear it, and reveal part of the image beneath.",
      "A new animal, art, or landmark image waits in every level, plus a daily challenge with its own picture and streak tracking. Levels and the daily challenge are always free to play.",
    ],
    platform: "iPhone & iPad",
    status: "Submitted for App Store review",
    screenshots: [
      { src: "/games/bloclyn/01-gameplay.webp", alt: "Bloclyn gameplay with colorful pieces on the board" },
      { src: "/games/bloclyn/02-credits.webp", alt: "Bloclyn credits and shop screen" },
      { src: "/games/bloclyn/03-board.webp", alt: "A fresh Bloclyn 10x10 board" },
    ],
    privacyUrl: "/bloclyn/privacy",
    termsUrl: "/bloclyn/terms",
    supportUrl: "/support#bloclyn",
  },
  {
    slug: "nowlyn",
    name: "Nowlyn",
    nameParts: { prefix: "NOW", suffix: "LYN", color: F },
    tagline: "A fast-paced reaction and timing game.",
    summary: "Tap at exactly the right moment, build your streak, and beat your best — simple to learn, hard to master.",
    description: [],
    platform: "iPhone & iPad",
    status: "Coming soon",
    screenshots: [],
  },
  {
    slug: "fibbyhex",
    name: "FibbyHex",
    nameParts: { prefix: "FIBBY", suffix: "HEX", color: F },
    tagline: "Fibonacci puzzles on a hexagonal board.",
    icon: "/games/fibbyhex/icon.webp",
    summary: "The Fibby sequence, reimagined on a hex grid — more paths, more strategy, more satisfying combos.",
    description: [],
    platform: "iPhone & iPad",
    status: "Coming soon",
    screenshots: [],
  },
  {
    slug: "arena-maxima",
    name: "Arena Maxima: Champion of Rome",
    tagline: "Learn the fighter, then win the crowd.",
    href: "/games/arena-maxima",
    icon: "/games/arena-maxima/icon.webp",
    summary: "Duel as a gladiator from slave to champion of Rome, then climb the online league town by town.",
    description: [
      "Arena Maxima is a one-on-one gladiator duel game. Your home is taken, your name is taken, and the sand is the only way back. Train your fighter, read your opponent, and win the crowd: block, strike, dodge and finish.",
      "Play a full career from age 18 to 38 offline, or enter the Games of Glory, the online league that climbs from your town to the city to the Arena Maxima in Rome. Medals and honours stack on every gladiator\u2019s page. Offline play sends nothing. The game has no ads and no tracking.",
    ],
    platform: "iPhone",
    status: "Coming soon to the App Store",
    screenshots: [
      { src: "/games/arena-maxima/01-menu.webp", alt: "Arena Maxima main menu" },
      { src: "/games/arena-maxima/02-map.webp", alt: "The map of Italia with towns and cities" },
      { src: "/games/arena-maxima/03-fight.webp", alt: "A gladiator duel in the arena" },
      { src: "/games/arena-maxima/04-rankings.webp", alt: "Rankings of the ludi" },
    ],
    privacyUrl: "/arena-maxima/privacy",
    supportUrl: "/arena-maxima/support",
    championsUrl: "/arena-maxima",
    accent: "#C8873A",
  },
];

export function getGame(slug: string): Game | undefined {
  return games.find((g) => g.slug === slug);
}

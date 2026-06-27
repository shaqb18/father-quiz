import type { AxisId } from "./axes";

export interface Question {
  id: string;
  axis: AxisId;
  text: string;
  reverse: boolean; // if true, agreement pushes toward the −pole
}

// 50 questions, punchy wording. Counts per axis are intentionally uneven —
// weighted toward the axes with the most genuinely distinct content. The
// scoring engine normalises per-axis by question count, so this is fine.
export const QUESTIONS: Question[] = [
  // ─── geo  (+ = China-leaning, − = West/India-leaning) · 9 ───
  {
    id: "geo-1",
    axis: "geo",
    reverse: false,
    text: "China's ports, highways and Port City built more than they broke. Worth it.",
  },
  {
    id: "geo-2",
    axis: "geo",
    reverse: false,
    text: "Annoy Delhi and the West all you like — just keep Beijing's money flowing.",
  },
  {
    id: "geo-3",
    axis: "geo",
    reverse: false,
    text: "India pokes its nose into our business far too often.",
  },
  {
    id: "geo-4",
    axis: "geo",
    reverse: false,
    text: "The West only remembers “human rights” when it wants to lean on us.",
  },
  {
    id: "geo-5",
    axis: "geo",
    reverse: false,
    text: "Beijing never lectures us about democracy over breakfast — now that's respect.",
  },
  {
    id: "geo-6",
    axis: "geo",
    reverse: true,
    text: "Our future's in Washington and Delhi's good books — not Beijing's debt ledger.",
  },
  {
    id: "geo-7",
    axis: "geo",
    reverse: true,
    text: "A nosy neighbour like India still beats a far-off landlord like China.",
  },
  {
    id: "geo-8",
    axis: "geo",
    reverse: true,
    text: "Leaning on Chinese loans and trade is a trap we should back out of.",
  },
  {
    id: "geo-9",
    axis: "geo",
    reverse: true,
    text: "When trouble hits, it's the Indian coast guard that turns up first — so let them in.",
  },

  // ─── integrity  (+ = clean, − = patronage) — "if YOU were in power" · 10 ───
  {
    id: "integrity-1",
    axis: "integrity",
    reverse: false,
    text: "In office, I'd turn down the mansions, perks and convoys — even the legal ones.",
  },
  {
    id: "integrity-2",
    axis: "integrity",
    reverse: false,
    text: "I'd let the watchdogs investigate me and my allies — no interference.",
  },
  {
    id: "integrity-3",
    axis: "integrity",
    reverse: false,
    text: "I'd put my assets and finances out in the open, even if rivals pounced on them.",
  },
  {
    id: "integrity-4",
    axis: "integrity",
    reverse: false,
    text: "Relatives angling for jobs or contracts? They'd get nothing from me.",
  },
  {
    id: "integrity-5",
    axis: "integrity",
    reverse: false,
    text: "I'd go after corruption even when it's my own party in the dock.",
  },
  {
    id: "integrity-6",
    axis: "integrity",
    reverse: true,
    text: "I'd hand state jobs to loyal supporters — as long as they could do the work.",
  },
  {
    id: "integrity-7",
    axis: "integrity",
    reverse: true,
    text: "If a project I believed in got stuck, I'd bend the rules to get it built.",
  },
  {
    id: "integrity-8",
    axis: "integrity",
    reverse: true,
    text: "Keeping power in the family just makes sense — who else can you really trust?",
  },
  {
    id: "integrity-9",
    axis: "integrity",
    reverse: true,
    text: "I'd quietly bury any probe that threatened to topple my coalition.",
  },
  {
    id: "integrity-10",
    axis: "integrity",
    reverse: true,
    text: "A fat personal “commission” on a foreign deal? Just the cost of doing business.",
  },

  // ─── style  (+ = populist, − = technocrat) · 9 ───
  {
    id: "style-1",
    axis: "style",
    reverse: false,
    text: "Give me a leader who can read a crowd over one who can read a spreadsheet.",
  },
  {
    id: "style-2",
    axis: "style",
    reverse: false,
    text: "A leader who turns up at the funeral house matters more than one who turns up for the budget debate.",
  },
  {
    id: "style-3",
    axis: "style",
    reverse: false,
    text: "Big, bold promises beat slow, careful, technocratic tinkering.",
  },
  {
    id: "style-4",
    axis: "style",
    reverse: false,
    text: "A president nobody actually voted for isn't a real president.",
  },
  {
    id: "style-5",
    axis: "style",
    reverse: false,
    text: "Mass rallies and people in the streets are democracy doing its job.",
  },
  {
    id: "style-6",
    axis: "style",
    reverse: true,
    text: "Competence matters more than the ability to fire up a crowd.",
  },
  {
    id: "style-7",
    axis: "style",
    reverse: true,
    text: "Show me the feasibility study before you lay the foundation stone.",
  },
  {
    id: "style-8",
    axis: "style",
    reverse: true,
    text: "Quiet, patient reform beats a charismatic wrecking ball.",
  },
  {
    id: "style-9",
    axis: "style",
    reverse: true,
    text: "The best government is a slightly boring one — when politics gets exciting, something's usually on fire.",
  },

  // ─── social  (+ = conservative, − = liberal) · 11 ───
  {
    id: "social-1",
    axis: "social",
    reverse: false,
    text: "Buddhism deserves the foremost place in the state — full stop.",
  },
  {
    id: "social-2",
    axis: "social",
    reverse: false,
    text: "When it's security versus civil liberties, security wins.",
  },
  {
    id: "social-3",
    axis: "social",
    reverse: false,
    text: "“What would Achchi say?” is a perfectly good basis for national policy.",
  },
  {
    id: "social-4",
    axis: "social",
    reverse: false,
    text: "Our war heroes shouldn't be dragged to court over how they fought.",
  },
  {
    id: "social-5",
    axis: "social",
    reverse: true,
    text: "Give the provinces real power — yes, the 13th Amendment. It's good for the country.",
  },
  {
    id: "social-6",
    axis: "social",
    reverse: true,
    text: "Let an independent international inquiry examine wartime abuses.",
  },
  {
    id: "social-7",
    axis: "social",
    reverse: true,
    text: "Scrap the Prevention of Terrorism Act for good.",
  },
  {
    id: "social-8",
    axis: "social",
    reverse: true,
    text: "Minority languages and faiths deserve real, actively protected status.",
  },
  {
    id: "social-9",
    axis: "social",
    reverse: true,
    text: "Same-sex relationships should be legal and recognised.",
  },
  {
    id: "social-10",
    axis: "social",
    reverse: true,
    text: "Guarantee women and minorities seats at the table in government.",
  },
  {
    id: "social-11",
    axis: "social",
    reverse: true,
    text: "Your speech, dress and lifestyle are yours — even when they offend tradition.",
  },

  // ─── economy  (+ = market/right, − = state/left) · 11 ───
  {
    id: "economy-1",
    axis: "economy",
    reverse: false,
    text: "SriLankan Airlines and the CEB bleed cash every year. Privatise them or shut them.",
  },
  {
    id: "economy-2",
    axis: "economy",
    reverse: false,
    text: "Let the market — not the government — set the price of fuel, power and essentials.",
  },
  {
    id: "economy-3",
    axis: "economy",
    reverse: false,
    text: "Lower taxes and less red tape is how you actually grow an economy.",
  },
  {
    id: "economy-4",
    axis: "economy",
    reverse: false,
    text: "Swallow the bitter IMF medicine now so our kids aren't stuck with the bill.",
  },
  {
    id: "economy-5",
    axis: "economy",
    reverse: false,
    text: "Give foreign investors tax breaks and looser labour rules to pull in capital (hello, Port City).",
  },
  {
    id: "economy-6",
    axis: "economy",
    reverse: true,
    text: "The state should guarantee jobs and generous welfare — even if the debt climbs.",
  },
  {
    id: "economy-7",
    axis: "economy",
    reverse: true,
    text: "Electricity and water should stay fully in public hands.",
  },
  {
    id: "economy-8",
    axis: "economy",
    reverse: true,
    text: "Tax the rich and big business hard to pay for public services.",
  },
  {
    id: "economy-9",
    axis: "economy",
    reverse: true,
    text: "The IMF's austerity has hurt ordinary people more than it's helped.",
  },
  {
    id: "economy-10",
    axis: "economy",
    reverse: true,
    text: "Strong unions and worker protections matter more than “investor confidence.”",
  },
  {
    id: "economy-11",
    axis: "economy",
    reverse: true,
    text: "Protect subsidies on food, fuel and fertiliser — even when money's tight.",
  },
];

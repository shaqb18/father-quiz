import type { AxisId } from "./axes";

export interface Persona {
  id: string;
  name: string;
  tier: 1 | 2 | 3 | 4; // 4 = fictional archetype
  fictional?: boolean; // true for tier 4
  coords: Record<AxisId, number>; // each −100..+100
  blurb: string; // one neutral line, shown on the card
  netPopularity?: string; // descriptive only, NOT used in maths
}

// Coordinate order in the spec table: geo, integrity, style, social, economy
export const PERSONAS: Persona[] = [
  {
    id: "mahinda_rajapaksa",
    name: "Mahinda Rajapaksa",
    tier: 1,
    coords: { geo: 70, integrity: -60, style: 90, social: 70, economy: -30 },
    blurb:
      "The wartime president who ended the civil war and courted Beijing. Adored by a rural base, dogged by family-patronage allegations. The statist builder.",
  },
  {
    id: "gotabaya_rajapaksa",
    name: "Gotabaya Rajapaksa",
    tier: 1,
    coords: { geo: 60, integrity: -50, style: -20, social: 80, economy: -20 },
    blurb:
      'The ex-defence-secretary "technocrat" turned president, toppled by the 2022 Aragalaya. Militarist, China-friendly, tax-cutting.',
  },
  {
    id: "ranil_wickremesinghe",
    name: "Ranil Wickremesinghe",
    tier: 1,
    coords: { geo: -70, integrity: -20, style: -80, social: -40, economy: 80 },
    blurb:
      "Six-time PM and crisis president; the IMF-wielding market technocrat who never won a popular mandate. Arrested in 2025 over misappropriation allegations.",
  },
  {
    id: "anura_dissanayake",
    name: "Anura Kumara Dissanayake",
    tier: 1,
    coords: { geo: 0, integrity: 80, style: 50, social: 0, economy: -50 },
    blurb:
      "The anti-corruption outsider who broke the two-party duopoly in 2024. Left-rooted but IMF-pragmatic, clean-image, cautious. The current president.",
  },
  {
    id: "sajith_premadasa",
    name: "Sajith Premadasa",
    tier: 1,
    coords: { geo: -40, integrity: 30, style: 40, social: 20, economy: -20 },
    blurb:
      "Welfare-populist son of a slain president; housing crusader and Leader of the Opposition. Centre-left \"social market\", India/West-friendly.",
  },
  {
    id: "wimal_weerawansa",
    name: "Wimal Weerawansa",
    tier: 1,
    coords: { geo: 50, integrity: -30, style: 80, social: 90, economy: -60 },
    blurb:
      "The firebrand nationalist orator: anti-West, anti-India, anti-privatisation. Sovereignty above all, decibels to match.",
  },
  {
    id: "harsha_de_silva",
    name: "Harsha de Silva",
    tier: 2,
    coords: { geo: -80, integrity: 70, style: -60, social: -30, economy: 60 },
    blurb:
      "The economist's economist: market-reformer, IMF-literate, builder of the 1990 ambulance service. Brilliant and clean — a little too managerial to move a crowd.",
  },
  {
    id: "mervyn_silva",
    name: "Mervyn Silva",
    tier: 2,
    coords: { geo: 10, integrity: -90, style: 60, social: 60, economy: 0 },
    blurb:
      "The original political bruiser: serial party-switcher, famous for tying an official to a tree and storming the state broadcaster. Muscle over rules.",
  },
  {
    id: "basil_rajapaksa",
    name: "Basil Rajapaksa",
    tier: 2,
    coords: { geo: 50, integrity: -70, style: -40, social: 50, economy: -10 },
    blurb:
      'The family\'s backroom strategist and "Mr. Economic Development" — architect of campaigns and budgets alike. Results over process.',
  },
  {
    id: "namal_rajapaksa",
    name: "Namal Rajapaksa",
    tier: 2,
    coords: { geo: 60, integrity: -50, style: 30, social: 60, economy: -20 },
    blurb:
      "The dynasty's heir apparent. Young, ambitious, nationalist — carrying the family name into the next round.",
  },
  {
    id: "champika_ranawaka",
    name: "Patali Champika Ranawaka",
    tier: 2,
    coords: { geo: -20, integrity: 20, style: -30, social: 40, economy: 10 },
    blurb:
      "Engineer-turned-politician; once a hardline Sinhala nationalist, now a dry, cerebral reformist. The one who reads the spreadsheet.",
  },
  {
    id: "sarath_fonseka",
    name: "Sarath Fonseka",
    tier: 2,
    coords: { geo: -30, integrity: 30, style: 40, social: 70, economy: -10 },
    blurb:
      "The Field Marshal who won the war then ran against his old boss — and was jailed for it. Blunt, security-first, fiercely independent.",
  },
  {
    id: "chandrika_kumaratunga",
    name: "Chandrika Kumaratunga",
    tier: 2,
    coords: { geo: -30, integrity: -10, style: 40, social: -50, economy: 20 },
    blurb:
      "Two-term president who survived an assassination attempt; reformist, devolution-friendly, market-opening. Charismatic and combative.",
  },
  {
    id: "maithripala_sirisena",
    name: "Maithripala Sirisena",
    tier: 2,
    coords: { geo: -10, integrity: -40, style: 10, social: 40, economy: -20 },
    blurb:
      'The "good governance" surprise of 2015 who unseated Mahinda, then watched his coalition unravel.',
  },
  {
    id: "mangala_samaraweera",
    name: "Mangala Samaraweera",
    tier: 2,
    coords: { geo: -70, integrity: 50, style: 0, social: -80, economy: 50 },
    blurb:
      "The liberal conscience of Sri Lankan politics: secular, pro-minority, pro-trade reformer. Plain-spoken to the end.",
  },
  {
    id: "tilvin_silva",
    name: "Tilvin Silva",
    tier: 2,
    coords: { geo: 10, integrity: 70, style: -20, social: 10, economy: -80 },
    blurb:
      "The JVP's steady ideological spine: orthodox left, organisation over charisma, suspicious of markets and elites alike.",
  },
  {
    id: "ma_sumanthiran",
    name: "M. A. Sumanthiran",
    tier: 2,
    coords: { geo: -60, integrity: 60, style: -40, social: -80, economy: 20 },
    blurb:
      "The TNA's constitutional lawyer: soft-spoken, devolution-focused, a persistent voice for Tamil rights and the rule of law.",
  },
  {
    id: "mano_ganesan",
    name: "Mano Ganesan",
    tier: 2,
    coords: { geo: -40, integrity: 30, style: 30, social: -60, economy: 0 },
    blurb:
      "Colombo's plain-talking minority-rights campaigner; a voice for Tamil and up-country communities, fluent in protest and parliament alike.",
  },
  {
    id: "karu_jayasuriya",
    name: "Karu Jayasuriya",
    tier: 2,
    coords: { geo: -10, integrity: 70, style: -20, social: 20, economy: 10 },
    blurb:
      "The courtly elder statesman and former Speaker; a “good governance” institutionalist who put parliament above party.",
  },
  {
    id: "rauff_hakeem",
    name: "Rauff Hakeem",
    tier: 2,
    coords: { geo: -10, integrity: -40, style: 30, social: -10, economy: -20 },
    blurb:
      "The SLMC's veteran dealmaker: a Muslim community leader and serial coalition kingmaker, pragmatic to the core.",
  },
  {
    id: "eran_wickramaratne",
    name: "Eran Wickramaratne",
    tier: 2,
    coords: { geo: -50, integrity: 80, style: -50, social: -20, economy: 60 },
    blurb:
      "The banker-turned-reformer: clean, market-minded and technocratic — a quiet advocate for good governance and open economics.",
  },
  {
    id: "dinesh_gunawardena",
    name: "Dinesh Gunawardena",
    tier: 2,
    coords: { geo: 40, integrity: -30, style: 20, social: 70, economy: -50 },
    blurb:
      "The old-left nationalist blueblood; MEP standard-bearer, statist and sovereignty-minded, steeped in Sinhala-nationalist tradition.",
  },
  {
    id: "ranjan_ramanayake",
    name: "Ranjan Ramanayake",
    tier: 3,
    coords: { geo: -30, integrity: 50, style: 70, social: -10, economy: -20 },
    blurb:
      "Film star turned crusading MP; loud, fearless, anti-corruption to a fault — once jailed for contempt for saying so. The people's showman.",
  },
  {
    id: "arjuna_ranatunga",
    name: "Arjuna Ranatunga",
    tier: 3,
    coords: { geo: -40, integrity: 20, style: 50, social: 30, economy: -10 },
    blurb:
      "The captain who lifted the '96 World Cup and never stopped fighting — in cricket boardrooms and cabinet alike. Combative, outspoken.",
  },
  {
    id: "sanath_jayasuriya",
    name: "Sanath Jayasuriya",
    tier: 3,
    coords: { geo: 30, integrity: 0, style: 60, social: 40, economy: 0 },
    blurb:
      "The Matara Marauder: explosive batsman, mass idol, briefly a deputy minister. Charisma first, ideology later.",
  },
  {
    id: "archetype_colombo7",
    name: "The Colombo 7 Liberal",
    tier: 4,
    fictional: true,
    coords: { geo: -70, integrity: 60, style: -50, social: -70, economy: 70 },
    blurb:
      "Cosmopolitan, market-friendly, progressive — fluent in three causes and zero rallies. Would rather email a think-tank than march.",
  },
  {
    id: "archetype_threewheeler",
    name: "The Three-Wheeler Maama",
    tier: 4,
    fictional: true,
    coords: { geo: 20, integrity: -20, style: 90, social: 60, economy: -30 },
    blurb:
      'Everyman pragmatist: "they\'re all crooks, but mine fixes the road." Wants relief, respect, and a strong hand on the wheel.',
  },
  {
    id: "archetype_aragalaya",
    name: "The Aragalaya Protestor",
    tier: 4,
    fictional: true,
    coords: { geo: -20, integrity: 90, style: 60, social: -40, economy: -30 },
    blurb:
      "Clean hands, raised fist. Anti-corruption maximalist, anti-austerity, allergic to dynasties and old men in white.",
  },
  {
    id: "archetype_gam",
    name: "The Gam Politician",
    tier: 4,
    fictional: true,
    coords: { geo: 30, integrity: -40, style: 40, social: 90, economy: -20 },
    blurb:
      "The village patron: temple committee, funeral house, a favour for everyone. Tradition, subsidies, and loyalty rule.",
  },
];

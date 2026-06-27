import type { AxisId } from "./axes";

export interface Round {
  emoji: string;
  title: string;
  subtitle: string;
}

/**
 * Each axis is presented as a themed "round" with a satirical, Sri-Lankan
 * interstitial before its questions. Keyed by axis id; order follows AXES.
 */
export const ROUNDS: Record<AxisId, Round> = {
  geo: {
    emoji: "🌏",
    title: "Sugar Daddy Diplomacy",
    subtitle: "China, India or the West — every father needs a foreign loan.",
  },
  integrity: {
    emoji: "🤝",
    title: "The 10% Round",
    subtitle: "If you ran the place… how clean would those hands really stay?",
  },
  style: {
    emoji: "📣",
    title: "Megaphone vs Spreadsheet",
    subtitle: "A leader who works the crowd, or one who works the Excel?",
  },
  social: {
    emoji: "🍵",
    title: "The Dinner-Table Round",
    subtitle: "Where Achchi, the monk and your cousin in Canada all start shouting.",
  },
  economy: {
    emoji: "🍛",
    title: "Who Pays for the Kottu?",
    subtitle: "Subsidies, the IMF, and the eternal price of dhal.",
  },
};

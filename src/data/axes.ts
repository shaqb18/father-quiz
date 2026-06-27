export type AxisId = "geo" | "integrity" | "style" | "social" | "economy";

export interface Axis {
  id: AxisId;
  // poles: negPole is the −100 end, posPole is the +100 end
  negPole: string; // shown when score < 0
  posPole: string; // shown when score > 0
  publicLabel: string;
}

export const AXES: Axis[] = [
  { id: "geo", negPole: "West-leaning", posPole: "China-leaning", publicLabel: "Geopolitics" },
  { id: "integrity", negPole: "Patronage", posPole: "Clean", publicLabel: "Integrity" },
  { id: "style", negPole: "Technocrat", posPole: "Populist", publicLabel: "Style" },
  { id: "social", negPole: "Liberal", posPole: "Conservative", publicLabel: "Social" },
  { id: "economy", negPole: "State/Left", posPole: "Market/Right", publicLabel: "Economy" },
];

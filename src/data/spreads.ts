import type { SpreadDefinition } from "../types";

export const FOCUS_OPTIONS: string[] = [
  "Clarity",
  "Love",
  "Career",
  "Growth",
  "Release",
  "Decision",
];

export const CORE_SPREADS: SpreadDefinition[] = [
  {
    id: "single",
    name: "Single insight",
    tagline: "One card, one clear message.",
    count: 1,
    positions: [{ title: "The message", prompt: "What you most need to see" }],
  },
  {
    id: "ppf",
    name: "Past · Present · Future",
    tagline: "How a situation is moving.",
    count: 3,
    positions: [
      { title: "Past", prompt: "What shaped this" },
      { title: "Present", prompt: "Where you stand now" },
      { title: "Future", prompt: "Where it is heading" },
    ],
  },
  {
    id: "sao",
    name: "Situation · Action · Outcome",
    tagline: "For a decision you are weighing.",
    count: 3,
    positions: [
      { title: "Situation", prompt: "The ground you are on" },
      { title: "Action", prompt: "The move worth making" },
      { title: "Outcome", prompt: "What it opens" },
    ],
  },
  {
    id: "cross",
    name: "Five card cross",
    tagline: "A wider look at one question.",
    count: 5,
    positions: [
      { title: "Situation", prompt: "What is true right now" },
      { title: "Obstacle", prompt: "What is in the way" },
      { title: "Root", prompt: "The deeper cause" },
      { title: "Guidance", prompt: "What to lean on" },
      { title: "Outcome", prompt: "Where it leads" },
    ],
  },
];

export const BOND_MIRROR_SPREAD: SpreadDefinition = {
  id: "bond",
  name: "Bond mirror",
  tagline: "Unlocked by your bond with this deck.",
  count: 4,
  positions: [
    { title: "You", prompt: "What you bring to the table" },
    { title: "Your deck", prompt: "What the deck sees in you" },
    { title: "Between you", prompt: "What is growing in the bond" },
    { title: "Next step", prompt: "What to explore together" },
  ],
};

export const YES_NO_SPREAD: SpreadDefinition = {
  id: "yes-no",
  name: "Yes / No tarot",
  tagline: "One card for a Yes, No, or It depends lean with context.",
  count: 1,
  positions: [{ title: "The lean", prompt: "What this card suggests" }],
};

export function getSpreadById(spreadId: string): SpreadDefinition {
  return (
    [...CORE_SPREADS, BOND_MIRROR_SPREAD, YES_NO_SPREAD].find(
      (s) => s.id === spreadId
    ) || CORE_SPREADS[0]
  );
}

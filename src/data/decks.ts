import type { DeckDefinition, DeckId } from "../types";

export const DECKS: DeckDefinition[] = [
  {
    "id": "rws",
    "name": "Rider-Waite-Smith",
    "short": "RWS",
    "blurb": "The 1909 deck that most modern readings are built on, read through its painted scenes."
  },
  {
    "id": "marseille",
    "name": "Tarot de Marseille",
    "short": "Marseille",
    "blurb": "The older French lineage, read through number, colour and the spaces between the figures."
  },
  {
    "id": "thoth",
    "name": "Thoth",
    "short": "Thoth",
    "blurb": "Crowley and Harris's esoteric deck, dense with astrology and alchemy."
  },
  {
    "id": "blasphemy",
    "name": "The Cards of Blasphemy",
    "short": "Blasphemy",
    "blurb": "A rare gothic deck inspired by the 22 Pathways of Lord of the Mysteries. Earned one card per week by opening the app and completing daily readings.",
    "rareOnly": true
  }
];

export interface DeckHistoryInfo {
  story: string;
  facts: Array<[string, string]>;
}

export const DECK_INFO: Record<DeckId, DeckHistoryInfo> = {
  rws: {
    story: "Conceived by Arthur Edward Waite and drawn by Pamela Colman Smith. Its fully illustrated minor cards made it the model for most modern decks.",
    facts: [
      ["Created by", "A. E. Waite and Pamela Colman Smith"],
      ["First published", "1909, London"],
      ["Suits", "Wands, Cups, Swords, Pentacles"],
      ["Numbering", "Strength is VIII, Justice is XI"],
    ],
  },
  marseille: {
    story: "A family of woodcut decks printed in France and nearby regions, with roots in earlier Italian tarot. Its number cards show patterns of suit symbols instead of scenes.",
    facts: [
      ["Created by", "Many card makers, including Nicolas Conver"],
      ["Period", "17th and 18th centuries"],
      ["Suits", "Batons, Cups, Swords, Coins"],
      ["Numbering", "Justice is VIII, Strength is XI"],
    ],
  },
  thoth: {
    story: "Designed by Aleister Crowley and painted by Lady Frieda Harris. It weaves astrology, Kabbalah and alchemy into its imagery and renames several major cards.",
    facts: [
      ["Created by", "Aleister Crowley and Lady Frieda Harris"],
      ["Painted", "1938 to 1943, published as a deck in 1969"],
      ["Suits", "Wands, Cups, Swords, Disks"],
      ["Numbering", "Adjustment is VIII, Lust is XI"],
    ],
  },
  blasphemy: {
    story: "Inspired by the 22 occult Pathways of Lord of the Mysteries, reimagined here with original Victorian gothic symbolism. Unlike the standard decks, Cards of Blasphemy never drop randomly—each card unlocks only after a full week (7 days) of opening Tarot Scars and completing a daily reading.",
    facts: [
      ["Rarity", "Rare deck (weekly dedication unlock)"],
      ["Unlock rule", "7 qualified days per card (open app + daily reading)"],
      ["Pathways", "22 Major Arcana inspired by Lord of the Mysteries"],
      ["Artwork", "Original gothic illustrations & pathway sigil plates"],
    ],
  },
};

export const INTERVIEW_QUESTIONS: string[] = [
  "Who are you as a deck?",
  "What is your greatest strength?",
  "Where are your limits?",
  "What are you here to teach me?",
  "How can I work with you best?",
  "Where could our bond lead?",
];

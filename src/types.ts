export type DeckId = "rws" | "marseille" | "thoth" | "blasphemy";

export type CardGlyph =
  | "sun"
  | "moon"
  | "star"
  | "sparkles"
  | "crown"
  | "eye"
  | "key"
  | "flame"
  | "mountain"
  | "scale"
  | "heart"
  | "wheel";

export interface DeckDefinition {
  id: DeckId;
  name: string;
  short: string;
  blurb: string;
  rareOnly?: boolean;
}

export interface CardTraditionCopy {
  name: string;
  numeral: string;
  description: string;
  upright: string;
  reversed: string;
}

export interface CardDefinition {
  key: string;
  glyph: CardGlyph;
  rws: CardTraditionCopy;
  marseille: CardTraditionCopy;
  thoth: CardTraditionCopy;
  blasphemy?: CardTraditionCopy;
}

export interface CardVariant {
  key: string;
  glyph: CardGlyph;
  tradition: DeckId;
  name: string;
  numeral: string;
  description: string;
  upright: string;
  reversedMeaning: string;
  pathway?: string;
  image?: string | null;
}

export interface DrawnCard extends CardVariant {
  reversed: boolean;
  position?: string;
}

export interface SpreadPosition {
  title: string;
  prompt: string;
}

export interface SpreadDefinition {
  id: string;
  name: string;
  tagline: string;
  count: number;
  positions: SpreadPosition[];
}

export interface SavedReadingCard {
  key: string;
  name: string;
  reversed: boolean;
  position?: string;
}

export interface SavedReading {
  id: string;
  date: string;
  deckId: DeckId;
  spreadId: string;
  question: string;
  focus: string;
  cards: SavedReadingCard[];
}

export interface InterpretationNote {
  id: string;
  author: string;
  date: string;
  text: string;
}

export type LoreCategory =
  | "Journey"
  | "Archetypes"
  | "Virtues"
  | "Trials"
  | "Celestial";

export interface LoreEntry {
  id: string;
  title: string;
  real_image: string | null;
  category: LoreCategory;
  lore_description: string;
  deck: DeckId;
  card_key: string;
}

export interface OwnedCardRecord {
  count: number;
  rare: boolean;
  date: string;
}

export interface DeckInterviewAnswer {
  key: string;
  reversed: boolean;
}

export interface DeckBond {
  active?: boolean;
  points: number;
  energy: number;
  since?: string;
  lastRecharge?: string;
  interview?: {
    date: string;
    answers: DeckInterviewAnswer[];
  };
}

export interface CollectionState {
  cards: Partial<Record<DeckId, Record<string, OwnedCardRecord>>>;
  bonds: Partial<Record<DeckId, DeckBond>>;
  cardBonds: Partial<Record<DeckId, string>>;
  lastLogin: string | null;
  readingDay: string | null;
  readingCards: number;
  openedDays?: string[];
  blasphemyReadingDays?: string[];
}

export interface CardReward {
  deckId: DeckId;
  key: string;
  rare: boolean;
  isNew: boolean;
  completed: boolean;
}

export interface CommunityPost {
  id: string;
  author: string;
  initials: string;
  date: string;
  text: string;
  likes: number;
  liked: boolean;
  mine: boolean;
}

export interface MentorMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface UserProfile {
  name: string;
  avatar?: string | null;
}

export interface PracticeItem {
  id: string;
  label: string;
  detail: string;
}

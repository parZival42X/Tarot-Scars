import type { CardDefinition, CardGlyph, CardVariant, DeckId, DrawnCard } from "../types";
import { BLASPHEMY_BY_KEY } from "./blasphemy";

export const MAJOR_ARCANA: CardDefinition[] = [
  {
    "key": "fool",
    "glyph": "sparkles",
    "rws": {
      "name": "The Fool",
      "numeral": "0",
      "description": "A traveller steps off a cliff edge with a small bundle and a white rose, trusting that the road will appear.",
      "upright": "A beginning that asks for faith rather than proof.",
      "reversed": "Hesitation, or a step taken before you were ready."
    },
    "marseille": {
      "name": "Le Mat",
      "numeral": "—",
      "description": "The unnumbered wanderer at the end of the trumps, bundle on a stick, followed by a cat that nips at his legs.",
      "upright": "A journey begun without a map.",
      "reversed": "Drifting with no direction at all."
    },
    "thoth": {
      "name": "The Fool",
      "numeral": "0",
      "description": "A figure in a horned mask steps into air, a tiger at his heel and a dove above his head.",
      "upright": "Pure beginning, before judgement gets involved.",
      "reversed": "A leap made without looking at all."
    }
  },
  {
    "key": "magician",
    "glyph": "key",
    "rws": {
      "name": "The Magician",
      "numeral": "I",
      "description": "A figure raises wand and cup, sword and pentacle on the table before him, channelling will into form.",
      "upright": "You already hold the tools. Make the first move.",
      "reversed": "Scattered focus and talent left unused."
    },
    "marseille": {
      "name": "Le Bateleur",
      "numeral": "I",
      "description": "A street performer at a small table with cup, coin, sword and baton — the four suits in miniature.",
      "upright": "Skill gathered in the hands, ready to be used.",
      "reversed": "Tricks that impress no one, including you."
    },
    "thoth": {
      "name": "The Magus",
      "numeral": "I",
      "description": "A winged figure holds wand, cup, sword and disk, encircled by the signs of Mercury.",
      "upright": "Will shaped into a working tool.",
      "reversed": "Cleverness spent on the wrong thing."
    }
  },
  {
    "key": "priestess",
    "glyph": "moon",
    "rws": {
      "name": "The High Priestess",
      "numeral": "II",
      "description": "Seated between the pillars of light and dark, a veiled figure guards a scroll half hidden by her cloak.",
      "upright": "Trust the quiet knowing that arrives before words.",
      "reversed": "A hunch you keep talking yourself out of."
    },
    "marseille": {
      "name": "La Papesse",
      "numeral": "II",
      "description": "A seated woman in blue and red opens a book of knowledge that is not for everyone.",
      "upright": "Study quietly before you speak.",
      "reversed": "Knowledge kept locked away from yourself."
    },
    "thoth": {
      "name": "The Priestess",
      "numeral": "II",
      "description": "Veiled and seated on a camel, the bow and crescent of the moon behind her.",
      "upright": "The inner voice, unhurried.",
      "reversed": "Intuition drowned out by noise."
    }
  },
  {
    "key": "empress",
    "glyph": "heart",
    "rws": {
      "name": "The Empress",
      "numeral": "III",
      "description": "A crowned woman in a garden of wheat and pomegranates, the sign of Venus at her feet.",
      "upright": "Nurture what is already growing around you.",
      "reversed": "Giving until there is nothing left to give."
    },
    "marseille": {
      "name": "L'Impératrice",
      "numeral": "III",
      "description": "A crowned empress with a shield of eagles, seated in profile, sceptre in hand.",
      "upright": "Growth that needs tending, not pushing.",
      "reversed": "Something fertile left untended."
    },
    "thoth": {
      "name": "The Empress",
      "numeral": "III",
      "description": "A crowned figure with a lotus sceptre, pelican and sparrow at her feet.",
      "upright": "Fertility of idea and body.",
      "reversed": "Overgrowth with no pruning."
    }
  },
  {
    "key": "emperor",
    "glyph": "crown",
    "rws": {
      "name": "The Emperor",
      "numeral": "IV",
      "description": "A stone throne with ram's heads, a ruler holding sceptre and orb with steady authority.",
      "upright": "Structure is what makes freedom possible.",
      "reversed": "Control held tighter than the situation needs."
    },
    "marseille": {
      "name": "L'Empereur",
      "numeral": "IV",
      "description": "A rigid ruler in profile, legs forming a square, sceptre held like a rule.",
      "upright": "Order, held firmly.",
      "reversed": "Order that has hardened into rigidity."
    },
    "thoth": {
      "name": "The Emperor",
      "numeral": "IV",
      "description": "A stern ruler on a ram throne, sceptre and orb, the sun of authority behind him.",
      "upright": "Order that lets things stand.",
      "reversed": "Rule for its own sake."
    }
  },
  {
    "key": "hierophant",
    "glyph": "scale",
    "rws": {
      "name": "The Hierophant",
      "numeral": "V",
      "description": "A teacher between two pillars blesses two acolytes, crossed keys at his feet.",
      "upright": "Tradition offers a map worth reading.",
      "reversed": "A path that no longer fits the shape of you."
    },
    "marseille": {
      "name": "Le Pape",
      "numeral": "V",
      "description": "The Pope blesses two kneeling figures, the keys of authority beside him.",
      "upright": "Guidance from a teacher or a tradition.",
      "reversed": "Authority you no longer trust."
    },
    "thoth": {
      "name": "The Hierophant",
      "numeral": "V",
      "description": "A figure between pillars, blessing with a wand, child and sword before him.",
      "upright": "Teaching that has been tested.",
      "reversed": "Doctrine outliving its meaning."
    }
  },
  {
    "key": "lovers",
    "glyph": "heart",
    "rws": {
      "name": "The Lovers",
      "numeral": "VI",
      "description": "Two figures under an angel, the tree of flame and the tree of fruit behind them.",
      "upright": "A choice made with the whole heart.",
      "reversed": "The head and the heart pointing different ways."
    },
    "marseille": {
      "name": "L'Amoureux",
      "numeral": "VI",
      "description": "A young figure between two paths, an arrow of choice overhead.",
      "upright": "A choice that cannot be made for you.",
      "reversed": "A choice avoided until time makes it."
    },
    "thoth": {
      "name": "The Lovers",
      "numeral": "VI",
      "description": "A marriage under an angel, the emperor and priestess figures joined by an arrow.",
      "upright": "Union that asks a real choice.",
      "reversed": "A union that avoids the choice."
    }
  },
  {
    "key": "chariot",
    "glyph": "wheel",
    "rws": {
      "name": "The Chariot",
      "numeral": "VII",
      "description": "An armoured driver steers two sphinxes that pull in different directions.",
      "upright": "Momentum follows a clear will.",
      "reversed": "Force without direction, going nowhere fast."
    },
    "marseille": {
      "name": "Le Chariot",
      "numeral": "VII",
      "description": "A driver in a square chariot, two horses pulling, no reins visible.",
      "upright": "Will that moves forward on its own momentum.",
      "reversed": "Drive that scatters in two directions."
    },
    "thoth": {
      "name": "The Chariot",
      "numeral": "VII",
      "description": "A driver in armour with the four kerubic beasts, grail in hand.",
      "upright": "Direction held against competing pulls.",
      "reversed": "Momentum without steering."
    }
  },
  {
    "key": "strength",
    "glyph": "flame",
    "rws": {
      "name": "Strength",
      "numeral": "VIII",
      "description": "A woman closes a lion's jaws gently, the infinity sign above her head.",
      "upright": "Gentle courage wins the long game.",
      "reversed": "Self-doubt wearing the mask of patience."
    },
    "marseille": {
      "name": "La Force",
      "numeral": "XI",
      "description": "A woman calmly opening a lion's mouth, a hat of flowers and a soft hand.",
      "upright": "Calm strength, exerted gently.",
      "reversed": "Force used where patience was needed."
    },
    "thoth": {
      "name": "Lust",
      "numeral": "XI",
      "description": "A woman rides a lion, cup in hand, the beast calmed by her openness.",
      "upright": "Strength that comes from accepting the animal self.",
      "reversed": "Instinct denied, then running the show."
    }
  },
  {
    "key": "hermit",
    "glyph": "star",
    "rws": {
      "name": "The Hermit",
      "numeral": "IX",
      "description": "An old figure on a peak lifts a lantern holding a six-pointed star.",
      "upright": "Step back and listen inward for a while.",
      "reversed": "Isolation mistaken for wisdom."
    },
    "marseille": {
      "name": "L'Ermite",
      "numeral": "IX",
      "description": "An old man in a cloak, lamp in hand, walking alone with a staff.",
      "upright": "Solitude that clarifies.",
      "reversed": "Solitude that only isolates."
    },
    "thoth": {
      "name": "The Hermit",
      "numeral": "IX",
      "description": "A cloaked figure with a lantern holding the sun, staff and serpent.",
      "upright": "Withdrawal to find your own light.",
      "reversed": "Withdrawal used as a hiding place."
    }
  },
  {
    "key": "wheel",
    "glyph": "wheel",
    "rws": {
      "name": "Wheel of Fortune",
      "numeral": "X",
      "description": "A great wheel turns beneath a sphinx, creatures rising and falling on its rim.",
      "upright": "The turning is in your favour.",
      "reversed": "Resisting a season that has already changed."
    },
    "marseille": {
      "name": "La Roue de Fortune",
      "numeral": "X",
      "description": "A wheel turned by figures, one climbing as another falls.",
      "upright": "A turn of luck you did not arrange.",
      "reversed": "A turn you keep trying to stop."
    },
    "thoth": {
      "name": "Fortune",
      "numeral": "X",
      "description": "A great wheel with three figures and a sphinx, lightning and lotus at the axis.",
      "upright": "A turning beyond your control.",
      "reversed": "Grip on a wheel that must turn."
    }
  },
  {
    "key": "justice",
    "glyph": "scale",
    "rws": {
      "name": "Justice",
      "numeral": "XI",
      "description": "A seated figure holds balanced scales and a sword that cuts without favour.",
      "upright": "Cause and effect, seen clearly at last.",
      "reversed": "An honest accounting you keep postponing."
    },
    "marseille": {
      "name": "La Justice",
      "numeral": "VIII",
      "description": "Justice holds scales and sword at trump eight, before the Hermit, in the older order.",
      "upright": "Weigh it honestly, then act.",
      "reversed": "A judgement made with a thumb on the scale."
    },
    "thoth": {
      "name": "Adjustment",
      "numeral": "VIII",
      "description": "A dancing figure balances the sword and scales, her foot resting on the moon.",
      "upright": "Balance restored by honest measurement.",
      "reversed": "A scale you are afraid to look at."
    }
  },
  {
    "key": "hanged",
    "glyph": "eye",
    "rws": {
      "name": "The Hanged Man",
      "numeral": "XII",
      "description": "Suspended by one ankle, a calm figure forms a triangle with his legs.",
      "upright": "A new angle changes the whole picture.",
      "reversed": "Waiting that has quietly become avoidance."
    },
    "marseille": {
      "name": "Le Pendu",
      "numeral": "XII",
      "description": "A figure hangs by one foot from a beam, hands behind the back, face composed.",
      "upright": "Suspension that teaches something.",
      "reversed": "Waiting with no willingness in it."
    },
    "thoth": {
      "name": "The Hanged Man",
      "numeral": "XII",
      "description": "A figure suspended head down, a serpent around him, the world inverted.",
      "upright": "Surrender that produces insight.",
      "reversed": "Suspension that has no purpose left."
    }
  },
  {
    "key": "death",
    "glyph": "moon",
    "rws": {
      "name": "Death",
      "numeral": "XIII",
      "description": "A skeleton rides through a field where a sun rises between two towers.",
      "upright": "An ending that makes room for what comes next.",
      "reversed": "Clinging to something that has already gone."
    },
    "marseille": {
      "name": "L'Arcane sans nom",
      "numeral": "XIII",
      "description": "The unnamed arcana: a skeleton cutting a path, the number left off the card entirely.",
      "upright": "An ending that must be allowed.",
      "reversed": "An ending refused, and so prolonged."
    },
    "thoth": {
      "name": "Death",
      "numeral": "XIII",
      "description": "A skeleton with a scythe, scorpion and fish, transformations in progress.",
      "upright": "Necessary ending, cutting cleanly.",
      "reversed": "Decay kept on life support."
    }
  },
  {
    "key": "temperance",
    "glyph": "sparkles",
    "rws": {
      "name": "Temperance",
      "numeral": "XIV",
      "description": "An angel pours water between two cups, one foot on land, one in the stream.",
      "upright": "Blend, balance, steady the pace.",
      "reversed": "Excess in whichever direction is easier."
    },
    "marseille": {
      "name": "Tempérance",
      "numeral": "XIV",
      "description": "An angel pours between two vessels, wings wide, one foot on the ground.",
      "upright": "Measure and blend.",
      "reversed": "Measure lost to appetite."
    },
    "thoth": {
      "name": "Art",
      "numeral": "XIV",
      "description": "Two vessels pour into each other, the arrow of the rainbow crossing the figure.",
      "upright": "Alchemy of two things becoming a third.",
      "reversed": "Elements that will not combine yet."
    }
  },
  {
    "key": "devil",
    "glyph": "flame",
    "rws": {
      "name": "The Devil",
      "numeral": "XV",
      "description": "Two chained figures beneath a horned figure, their chains loose enough to lift.",
      "upright": "Name what holds you and it begins to loosen.",
      "reversed": "The chain was never locked. Look again."
    },
    "marseille": {
      "name": "Le Diable",
      "numeral": "XV",
      "description": "A horned figure above two small chained figures in the dark.",
      "upright": "A binding you can see clearly now.",
      "reversed": "A binding that begins to slacken."
    },
    "thoth": {
      "name": "The Devil",
      "numeral": "XV",
      "description": "A horned figure with an inverted pentagram, two figures loosely chained.",
      "upright": "Material attachment seen plainly.",
      "reversed": "The attachment losing its grip."
    }
  },
  {
    "key": "tower",
    "glyph": "mountain",
    "rws": {
      "name": "The Tower",
      "numeral": "XVI",
      "description": "Lightning strikes a crown from a tower, two figures falling into the dark.",
      "upright": "The truth breaks through, loudly.",
      "reversed": "Delay only makes the collapse louder."
    },
    "marseille": {
      "name": "La Maison Dieu",
      "numeral": "XVI",
      "description": "The house of God struck, a crown and bodies tumbling from a burning tower.",
      "upright": "A structure that has to come down.",
      "reversed": "The fall postponed, not prevented."
    },
    "thoth": {
      "name": "The Tower",
      "numeral": "XVI",
      "description": "A tower struck by lightning, the eye and dove in the storm around it.",
      "upright": "Collapse that clears the ground.",
      "reversed": "A collapse dragged out."
    }
  },
  {
    "key": "star",
    "glyph": "star",
    "rws": {
      "name": "The Star",
      "numeral": "XVII",
      "description": "A figure pours water onto land and pool beneath a sky of eight stars.",
      "upright": "Hope, quietly restored.",
      "reversed": "Faith running thin. Rest before deciding."
    },
    "marseille": {
      "name": "L'Étoile",
      "numeral": "XVII",
      "description": "A figure pours water under one large star and seven smaller ones.",
      "upright": "Quiet renewal.",
      "reversed": "Hope withheld from yourself."
    },
    "thoth": {
      "name": "The Star",
      "numeral": "XVII",
      "description": "Nuit pouring from two vessels, stars and a butterfly above her.",
      "upright": "Clear hope after the breaking.",
      "reversed": "Hope kept at a distance."
    }
  },
  {
    "key": "moon",
    "glyph": "moon",
    "rws": {
      "name": "The Moon",
      "numeral": "XVIII",
      "description": "A moon drips light onto a path between two towers, a dog and a wolf howling.",
      "upright": "Not everything is clear, and that is the lesson.",
      "reversed": "Fear speaking louder than fact."
    },
    "marseille": {
      "name": "La Lune",
      "numeral": "XVIII",
      "description": "A moon over two towers, a dog and a wolf, a crayfish emerging from the water.",
      "upright": "A path half lit, walked carefully.",
      "reversed": "Imagined fears taken as fact."
    },
    "thoth": {
      "name": "The Moon",
      "numeral": "XVIII",
      "description": "A moon with a face, towers, and creatures rising from a pool.",
      "upright": "The unconscious showing itself in symbols.",
      "reversed": "Symbols mistaken for facts."
    }
  },
  {
    "key": "sun",
    "glyph": "sun",
    "rws": {
      "name": "The Sun",
      "numeral": "XIX",
      "description": "A child on a white horse under a broad sun, sunflowers behind a low wall.",
      "upright": "Clarity, warmth, a plain yes.",
      "reversed": "Joy dimmed by doubt you can set down."
    },
    "marseille": {
      "name": "Le Soleil",
      "numeral": "XIX",
      "description": "A broad sun above two figures, warmth without shadow.",
      "upright": "Plain daylight on the situation.",
      "reversed": "Warmth that hasn't reached you yet."
    },
    "thoth": {
      "name": "The Sun",
      "numeral": "XIX",
      "description": "Two children beneath a great sun, roses and signs of union around them.",
      "upright": "Clarity and vitality, plainly.",
      "reversed": "Vitality clouded by doubt."
    }
  },
  {
    "key": "judgement",
    "glyph": "crown",
    "rws": {
      "name": "Judgement",
      "numeral": "XX",
      "description": "An angel's trumpet wakes figures rising from open graves.",
      "upright": "A call to rise and answer.",
      "reversed": "Silencing the call because it is inconvenient."
    },
    "marseille": {
      "name": "Le Jugement",
      "numeral": "XX",
      "description": "An angel sounds a trumpet and figures rise at the call.",
      "upright": "An invitation to begin again.",
      "reversed": "A call you pretend not to hear."
    },
    "thoth": {
      "name": "The Aeon",
      "numeral": "XX",
      "description": "An angel sounding a trumpet, the figure of Horus rising in the circle of fire.",
      "upright": "A new era announcing itself.",
      "reversed": "An era refused at the threshold."
    }
  },
  {
    "key": "world",
    "glyph": "wheel",
    "rws": {
      "name": "The World",
      "numeral": "XXI",
      "description": "A dancer inside a laurel wreath, the four fixed signs at the corners.",
      "upright": "Completion. The circle closes.",
      "reversed": "One thread still loose before it can close."
    },
    "marseille": {
      "name": "Le Monde",
      "numeral": "XXI",
      "description": "A figure inside a wreath, the four creatures at the corners of the card.",
      "upright": "A cycle finished well.",
      "reversed": "A cycle that needs one more step."
    },
    "thoth": {
      "name": "The Universe",
      "numeral": "XXI",
      "description": "A dancing figure within a wreath, the four beasts and the eye at the centre.",
      "upright": "Completion and the return to the beginning.",
      "reversed": "A closure left unfinished."
    }
  }
] as CardDefinition[];

export function getCardsForDeck(deckId: DeckId = "rws"): CardVariant[] {
  return MAJOR_ARCANA.map((card) => {
    if (deckId === "blasphemy") {
      const meta = BLASPHEMY_BY_KEY[card.key];
      if (meta) {
        return {
          key: card.key,
          glyph: meta.glyph,
          tradition: "blasphemy",
          name: meta.copy.name,
          numeral: meta.numeral,
          description: meta.copy.description,
          upright: meta.copy.upright,
          reversedMeaning: meta.copy.reversed,
          pathway: meta.pathway,
          image: meta.image,
        };
      }
    }
    const tradition = card[deckId] || card.rws;
    const defaultImage =
      deckId === "marseille"
        ? `/lore/marseille-${card.key}.jpg`
        : `/lore/rws-${card.key}.jpg`;
    return {
      key: card.key,
      glyph: card.glyph as CardGlyph,
      tradition: deckId,
      name: tradition.name,
      numeral: tradition.numeral,
      description: tradition.description,
      upright: tradition.upright,
      reversedMeaning: tradition.reversed,
      image: defaultImage,
    };
  });
}

export function findCardByName(name: string, deckId: DeckId = "rws"): CardVariant | undefined {
  return getCardsForDeck(deckId).find((card) => card.name === name);
}

export function dateKey(date: Date = new Date()): string {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

export function getCardOfTheDay(key: string, deckId: DeckId = "rws"): DrawnCard {
  const deck = getCardsForDeck(deckId);
  let hash = 7;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) % 100000;
  }
  return {
    ...deck[hash % deck.length],
    reversed: hash % 3 === 0,
  };
}

export function shuffleDeck(deckId: DeckId = "rws"): CardVariant[] {
  const deck = getCardsForDeck(deckId);
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

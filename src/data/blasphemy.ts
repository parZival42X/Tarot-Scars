import type { CardGlyph, CardTraditionCopy, LoreCategory } from "../types";

export interface BlasphemyCardMeta {
  key: string;
  pathway: string;
  numeral: string;
  glyph: CardGlyph;
  category: LoreCategory;
  image: string | null;
  copy: CardTraditionCopy;
  lore: string;
}

export const BLASPHEMY_CARDS: BlasphemyCardMeta[] = [
  {
    key: "fool",
    pathway: "Seer Pathway",
    numeral: "0",
    glyph: "sparkles",
    category: "Archetypes",
    image: "/src/assets/images/blasphemy_fool_1798569884167.jpg",
    copy: {
      name: "The Fool",
      numeral: "0",
      description:
        "A masked figure in a high-collared coat stands above silver fog while three clockwork stars dangle on crimson threads.",
      upright: "A step into the unknown where misdirection, curiosity, and quiet foresight protect the traveler.",
      reversed: "Getting lost inside your own illusions, or performing a role until you forget who is beneath the mask.",
    },
    lore: "The first Card of Blasphemy honors the Seer's domain of fog, grafting, and hidden history.\n\nIt portrays a masked traveler suspended between truth and theater. Every beginning looks foolish to those who only trust solid ground—yet fog hides pitfalls and doorways alike.",
  },
  {
    key: "magician",
    pathway: "Apprentice Pathway",
    numeral: "I",
    glyph: "key",
    category: "Journey",
    image: "/src/assets/images/blasphemy_door_1798569885126.jpg",
    copy: {
      name: "Door",
      numeral: "I",
      description:
        "A tarnished brass archway hangs inside a starlit void, centered on a floating skeleton key radiating astrolabe rings.",
      upright: "Passage through a barrier that once seemed sealed; resourcefulness and timing open the way.",
      reversed: "Wandering too far from your anchor, or opening a threshold before understanding what waits on the other side.",
    },
    lore: "Where ordinary decks depict a conjurer at a table, the Card of Door opens onto the sky between worlds.\n\nIt represents curiosity tempered by discipline: a key is only useful when you remember which lock belongs to home.",
  },
  {
    key: "priestess",
    pathway: "Savant Pathway",
    numeral: "II",
    glyph: "scale",
    category: "Virtues",
    image: "/lore/marseille-priestess.jpg",
    copy: {
      name: "Paragon",
      numeral: "II",
      description:
        "Brass calipers, folded blueprints, and an incandescent lantern rest on a drafting slate dusted with pale filings.",
      upright: "Quiet craftsmanship, patient study, and turning theory into something sturdy and useful.",
      reversed: "Over-engineering a simple answer, or hoarding knowledge without putting it to work.",
    },
    lore: "The Card of Paragon celebrates the disciplined mind that turns mystery into mechanism.\n\nTrue wisdom here is measured not by secrets kept behind a veil, but by what can be shaped, tested, and built to endure.",
  },
  {
    key: "empress",
    pathway: "Assassin Pathway",
    numeral: "III",
    glyph: "flame",
    category: "Trials",
    image: "/lore/marseille-empress.jpg",
    copy: {
      name: "Demoness",
      numeral: "III",
      description:
        "Dark silk threads wind around a cracked silver mirror while black frost blooms across a windowpane.",
      upright: "Magnetic persuasion, sharp instinct, and seeing straight through a fragile facade.",
      reversed: "Allowing vanity, spite, or quiet resentment to dictate the next move.",
    },
    lore: "Behind the polished glass of the Demoness card lies the tension between beauty and ruin.\n\nIt warns that allure can clarify or deceive—and that what breaks quickly was often brittle long before the frost arrived.",
  },
  {
    key: "emperor",
    pathway: "Lawyer Pathway",
    numeral: "IV",
    glyph: "crown",
    category: "Archetypes",
    image: "/src/assets/images/blasphemy_emperor_1798569885827.jpg",
    copy: {
      name: "Black Emperor",
      numeral: "IV",
      description:
        "An obsidian throne rises beneath a fractured crimson eclipse, crowned by a jagged gold diadem and crossed iron scepters.",
      upright: "Command of the rules, leveraging loopholes wisely, and reshaping an outdated order with authority.",
      reversed: "Twisting structure purely for ego until the very laws holding things up collapse.",
    },
    lore: "The Black Emperor rules in the shadows between written law and lived reality.\n\nEvery system carries cracks and exceptions. This card asks whether you are bending rules to bring fairer order—or merely to crown yourself.",
  },
  {
    key: "hierophant",
    pathway: "Sailor Pathway",
    numeral: "V",
    glyph: "flame",
    category: "Trials",
    image: "/lore/marseille-hierophant.jpg",
    copy: {
      name: "Tyrant",
      numeral: "V",
      description:
        "Forked lightning strikes an iron lighthouse perched above black waves and a coiled bronze trident.",
      upright: "Unflinching force, decisive presence, and meeting a storm head-on without flinching.",
      reversed: "Mistaking volume for authority, or letting anger drown out clear navigation.",
    },
    lore: "Born of storm clouds and deep tides, the Card of Tyrant remembers how terrifying raw power feels on open water.\n\nStrength of command endures only when paired with a steady helm.",
  },
  {
    key: "lovers",
    pathway: "Marauder Pathway",
    numeral: "VI",
    glyph: "eye",
    category: "Trials",
    image: "/lore/marseille-lovers.jpg",
    copy: {
      name: "Error",
      numeral: "VI",
      description:
        "A single crystal monocle hovers above two intersecting golden rings, casting a double shadow on parchment.",
      upright: "Spotting the hidden flaw in a bargain, clever adaptation, and noticing what others overlook.",
      reversed: "Taking shortcuts that quietly trade trust for a temporary advantage.",
    },
    lore: "The Card of Error studies the tiny discrepancy where two certainties fail to line up.\n\nA misplaced glance or unchecked assumption can change the whole outcome—for better or worse.",
  },
  {
    key: "chariot",
    pathway: "Hunter Pathway",
    numeral: "VII",
    glyph: "flame",
    category: "Journey",
    image: "/lore/marseille-chariot.jpg",
    copy: {
      name: "Red Priest",
      numeral: "VII",
      description:
        "An iron banner flies above charred embers and crossed cavalry spears at the crest of a twilight ridge.",
      upright: "Bold strategy, rallying allies around one clear goal, and advancing with disciplined fire.",
      reversed: "Starting a conflict you did not plan to finish, or burning energy on the wrong battle.",
    },
    lore: "The Red Priest treats willpower as a campfire that can either warm a camp or consume a hillside.\n\nVictory belongs less to the fiercest charge than to the strategist who knows when to hold the ridge.",
  },
  {
    key: "strength",
    pathway: "Warrior Pathway",
    numeral: "VIII",
    glyph: "sun",
    category: "Virtues",
    image: "/lore/marseille-strength.jpg",
    copy: {
      name: "Twilight Giant",
      numeral: "VIII",
      description:
        "A weathered brass greatsword stands planted before a fading amber horizon, framed by iron pauldrons.",
      upright: "Steadfast endurance, protecting what matters, and calm resilience when the day grows long.",
      reversed: "Carrying heavy armor long after the fight has ended, leaving no room to rest.",
    },
    lore: "Standing at the meeting point of dusk and night, the Twilight Giant embodies quiet fortitude.\n\nCourage here is rarely loud; it is the decision to stay upright when shadows lengthen.",
  },
  {
    key: "hermit",
    pathway: "Mystery Pryer Pathway",
    numeral: "IX",
    glyph: "eye",
    category: "Celestial",
    image: "/src/assets/images/blasphemy_hermit_1798571329857.jpg",
    copy: {
      name: "Hermit",
      numeral: "IX",
      description:
        "An owl's amber eye gleams through stacked leather folios and a flickering brass oil lamp.",
      upright: "Deep inquiry, uncovering a forgotten clue, and looking beyond comforting surface stories.",
      reversed: "Chasing riddles until you lose touch with ordinary kindness and daylight.",
    },
    lore: "In the Cards of Blasphemy, the Hermit guards the thin margin between insight and obsession.\n\nA lamp illuminates the page in front of you; stare too long into the dark beyond, and you forget to turn it.",
  },
  {
    key: "wheel",
    pathway: "Monster Pathway",
    numeral: "X",
    glyph: "wheel",
    category: "Celestial",
    image: "/src/assets/images/blasphemy_wheel_1798569885580.jpg",
    copy: {
      name: "Wheel of Fortune",
      numeral: "X",
      description:
        "A colossal brass astronomical wheel encircled by a coiled silver serpent hangs above misty rooftops as golden sand falls.",
      upright: "A turn in timing, fortunate coincidence, and staying humble while the cycle moves in your favor.",
      reversed: "Trying to outsmart chance or clinging tightly to a turn that has already passed.",
    },
    lore: "The serpent biting its tail reminds every reader that fortune is circular, never linear.\n\nGood luck asks for gratitude and readiness; hard turns ask for patience until the dial comes around again.",
  },
  {
    key: "justice",
    pathway: "Arbiter Pathway",
    numeral: "XI",
    glyph: "scale",
    category: "Virtues",
    image: "/lore/marseille-justice.jpg",
    copy: {
      name: "Justiciar",
      numeral: "XI",
      description:
        "A heavy obsidian gavel rests across balanced brass scales beneath a carved stone lintel.",
      upright: "Clear boundaries, enforcing fair agreements, and speaking plainly when lines have been crossed.",
      reversed: "Judging harshly without weighing intent, or enforcing rules unevenly.",
    },
    lore: "The Justiciar sets firm ground beneath uncertain feet.\n\nOrder is worthy only when it protects the quiet and the bold by the same measure.",
  },
  {
    key: "hanged",
    pathway: "Secrets Suppliant Pathway",
    numeral: "XII",
    glyph: "moon",
    category: "Trials",
    image: "/src/assets/images/blasphemy_hanged_1798571330951.jpg",
    copy: {
      name: "Hanged Man",
      numeral: "XII",
      description:
        "Silver chains descend from an inverted arch above dark water where a shadow reflects upright.",
      upright: "Surrendering an old certainty, enduring a hard sacrifice, and listening to what discomfort teaches.",
      reversed: "Romanticizing suffering or refusing an easy exit when the lesson is complete.",
    },
    lore: "Inverted between sky and reflection, the Hanged Man represents the cost of transformation.\n\nSometimes stepping downward is the only honest path to seeing clearly.",
  },
  {
    key: "death",
    pathway: "Corpse Collector Pathway",
    numeral: "XIII",
    glyph: "mountain",
    category: "Journey",
    image: "/src/assets/images/blasphemy_death_1798571330119.jpg",
    copy: {
      name: "Death",
      numeral: "XIII",
      description:
        "A feathered pale lantern drifts above quiet river reeds and stone ferry steps veiled in winter mist.",
      upright: "A dignified farewell, closing a finished chapter, and making peace with natural endings.",
      reversed: "Lingering on the riverbank, unable to release what has already departed.",
    },
    lore: "The pale ferryman's card holds solemn calm rather than cruelty.\n\nBy honoring what has ended, you clear the path for whatever quiet dawn waits downstream.",
  },
  {
    key: "temperance",
    pathway: "Prisoner Pathway",
    numeral: "XIV",
    glyph: "key",
    category: "Virtues",
    image: "/lore/marseille-temperance.jpg",
    copy: {
      name: "Chained",
      numeral: "XIV",
      description:
        "Wrought-iron shackles lie half-unlatched beside a single blooming pale thorn on cold flagstones.",
      upright: "Measured restraint, mastering restless impulses, and holding your center under pressure.",
      reversed: "Bottling feelings so tightly that they snap when least expected.",
    },
    lore: "Restraint is often mistaken for weakness; the Card of the Chained argues otherwise.\n\nChoosing when to hold back—and when to unlatch the chain—is true freedom.",
  },
  {
    key: "devil",
    pathway: "Criminal Pathway",
    numeral: "XV",
    glyph: "flame",
    category: "Trials",
    image: "/lore/marseille-devil.jpg",
    copy: {
      name: "Abyss",
      numeral: "XV",
      description:
        "Deep crimson magma glimmers at the base of a vertical basalt fissure ringed with dark iron spikes.",
      upright: "Facing raw desire and temptation without pretending they do not exist.",
      reversed: "Stepping back from the edge and refusing a destructive impulse before it takes hold.",
    },
    lore: "The Abyss card holds a blunt mirror to the shadow side of ambition.\n\nNaming the craving strips it of half its power; ignoring it lets it pull from the dark.",
  },
  {
    key: "tower",
    pathway: "Reader Pathway",
    numeral: "XVI",
    glyph: "eye",
    category: "Archetypes",
    image: "/src/assets/images/blasphemy_tower_1798571330373.jpg",
    copy: {
      name: "White Tower",
      numeral: "XVI",
      description:
        "A tall alabaster spire pierced by a golden compass rises above clouds of swirling ink and parchment.",
      upright: "Clear deduction, sudden insight that topples false assumptions, and seeing the whole structure.",
      reversed: "Overthinking past the moment to act, or trusting cleverness over lived experience.",
    },
    lore: "Like a watchtower above fog, the White Tower values lucidity over comfort.\n\nWhen a false belief cracks, the falling stone clears the view for miles.",
  },
  {
    key: "star",
    pathway: "Sleepless Pathway",
    numeral: "XVII",
    glyph: "star",
    category: "Celestial",
    image: "/src/assets/images/blasphemy_star_1798571331528.jpg",
    copy: {
      name: "Darkness",
      numeral: "XVII",
      description:
        "A velvet midnight sky strewn with silver constellations arches peacefully over dark pines and a quiet lamp.",
      upright: "Deep rest, gentle solace during grief, and finding stillness beneath a calm night sky.",
      reversed: "Restlessness, sleepless worry, or fighting quiet when you need recovery most.",
    },
    lore: "Far from menacing, the Card of Darkness is a sanctuary of hush and silver starlight.\n\nNot every answer arrives at noon; some grow clear only after the eyes adjust to night.",
  },
  {
    key: "moon",
    pathway: "Apothecary Pathway",
    numeral: "XVIII",
    glyph: "moon",
    category: "Celestial",
    image: "/src/assets/images/blasphemy_moon_1798569886390.jpg",
    copy: {
      name: "Moon",
      numeral: "XVIII",
      description:
        "A luminous crimson full moon rises above an obsidian pool framed by glass apothecary vials and silver thorn roses.",
      upright: "Renewal, quiet healing, intuition, and brewing patience out of difficult seasons.",
      reversed: "Moods running high beneath a clouded sky, or leaning on half-measures instead of real rest.",
    },
    lore: "Beneath the crimson glow of the Moon, tangled vines and glass vials speak of quiet alchemy.\n\nHealing is rarely instant; like steeped herbs, change takes water, darkness, and time.",
  },
  {
    key: "sun",
    pathway: "Bard Pathway",
    numeral: "XIX",
    glyph: "sun",
    category: "Celestial",
    image: "/src/assets/images/blasphemy_sun_1798569887167.jpg",
    copy: {
      name: "Sun",
      numeral: "XIX",
      description:
        "A blazing golden halo fills a ruined gothic cathedral nave as amber shafts illuminate a brass brazier and white lilies.",
      upright: "Open clarity, honest warmth, purification of old doubts, and renewed vitality.",
      reversed: "Dimmed confidence or pushing forward into brightness before you are ready to be seen.",
    },
    lore: "Inside stone ruins, a single golden sun turns shadow into architecture.\n\nThe Card of the Sun asks for plain speech, generous light, and the courage to leave hidden corners behind.",
  },
  {
    key: "judgement",
    pathway: "Spectator Pathway",
    numeral: "XX",
    glyph: "eye",
    category: "Archetypes",
    image: "/lore/marseille-judgement.jpg",
    copy: {
      name: "Visionary",
      numeral: "XX",
      description:
        "A pale quill hovers over a rippled golden mirror surrounded by concentric rings of watching stars.",
      upright: "Self-awareness, stepping back to read the room clearly, and writing a truer next chapter.",
      reversed: "Drifting into detachment or quietly steering others without saying what you mean.",
    },
    lore: "The Visionary observes before speaking, noticing currents beneath polite words.\n\nTrue clarity begins by watching your own story with the same honesty you lend everyone else.",
  },
  {
    key: "world",
    pathway: "Mother Pathway",
    numeral: "XXI",
    glyph: "heart",
    category: "Journey",
    image: "/src/assets/images/blasphemy_world_1798571330969.jpg",
    copy: {
      name: "Mother",
      numeral: "XXI",
      description:
        "Golden wheat, gnarled olive roots, and a crescent sickle encircle a quiet cradle of dark earth.",
      upright: "Abundant harvest, nurturing what you built, and completing a full cycle of growth.",
      reversed: "Over-giving until the soil runs dry, or holding back a harvest that is ready to share.",
    },
    lore: "The final Card of Blasphemy closes the circle in rich, patient soil.\n\nEvery ambitious tower, storm, and star eventually returns to the ground—ready to feed what sprouts next.",
  },
];

export const BLASPHEMY_BY_KEY: Record<string, BlasphemyCardMeta> =
  Object.fromEntries(BLASPHEMY_CARDS.map((card) => [card.key, card]));

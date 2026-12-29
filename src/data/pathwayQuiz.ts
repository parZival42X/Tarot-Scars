export interface SequenceStep {
  sequence: number;
  title: string;
}

export interface PathwayProfile {
  cardKey: string;
  pathway: string;
  cardName: string;
  seq0: string;
  summary: string;
  actingPrinciple: string;
  traits: string[];
  ladder: SequenceStep[];
}

export const PATHWAY_PROFILES: PathwayProfile[] = [
  {
    cardKey: "fool",
    pathway: "Seer",
    cardName: "The Fool",
    seq0: "The Fool",
    summary: "You stay calm inside uncertainty, reading subtle clues and keeping your true cards close to the chest.",
    actingPrinciple: "Prepare carefully, perform lightly, and never let the audience see every string.",
    traits: ["Foresight", "Composure", "Misdirection"],
    ladder: [
      { sequence: 9, title: "Seer" },
      { sequence: 8, title: "Clown" },
      { sequence: 7, title: "Magician" },
      { sequence: 6, title: "Faceless" },
      { sequence: 5, title: "Marionettist" },
      { sequence: 4, title: "Bizarro Sorcerer" },
      { sequence: 0, title: "The Fool" },
    ],
  },
  {
    cardKey: "magician",
    pathway: "Apprentice",
    cardName: "Door",
    seq0: "Door",
    summary: "Curiosity drives you past closed doors. You learn quickly, improvise cleanly, and value freedom of movement.",
    actingPrinciple: "Cross new thresholds boldly, but always remember the way home.",
    traits: ["Wandering", "Quick study", "Adaptability"],
    ladder: [
      { sequence: 9, title: "Apprentice" },
      { sequence: 8, title: "Trickmaster" },
      { sequence: 7, title: "Astrologer" },
      { sequence: 6, title: "Scribe" },
      { sequence: 5, title: "Traveler" },
      { sequence: 4, title: "Secrets Sorcerer" },
      { sequence: 0, title: "Door" },
    ],
  },
  {
    cardKey: "priestess",
    pathway: "Savant",
    cardName: "Paragon",
    seq0: "Paragon",
    summary: "You prefer things that can be measured, built, and improved—turning abstract theory into lasting craft.",
    actingPrinciple: "Understand the mechanism before judging the mystery.",
    traits: ["Precision", "Craftsmanship", "Recall"],
    ladder: [
      { sequence: 9, title: "Savant" },
      { sequence: 8, title: "Archaeologist" },
      { sequence: 7, title: "Appraiser" },
      { sequence: 6, title: "Artisan" },
      { sequence: 5, title: "Astronomer" },
      { sequence: 4, title: "Alchemist" },
      { sequence: 0, title: "Paragon" },
    ],
  },
  {
    cardKey: "empress",
    pathway: "Assassin",
    cardName: "Demoness",
    seq0: "Demoness",
    summary: "You notice fragile seams in people and plans alike, moving with poise, sharpness, and quiet magnetism.",
    actingPrinciple: "Stay unseen until the decisive instant, and never mistake charm for trust.",
    traits: ["Poise", "Sharp instinct", "Subtlety"],
    ladder: [
      { sequence: 9, title: "Assassin" },
      { sequence: 8, title: "Instigator" },
      { sequence: 7, title: "Witch" },
      { sequence: 6, title: "Demoness of Pleasure" },
      { sequence: 5, title: "Demoness of Affliction" },
      { sequence: 4, title: "Demoness of Despair" },
      { sequence: 0, title: "Demoness" },
    ],
  },
  {
    cardKey: "emperor",
    pathway: "Lawyer",
    cardName: "Black Emperor",
    seq0: "Black Emperor",
    summary: "You read rules as living architecture—seeing both the order they protect and the loopholes waiting inside them.",
    actingPrinciple: "Master the letter of the law so you know when order needs bending.",
    traits: ["Strategy", "Persuasion", "Authority"],
    ladder: [
      { sequence: 9, title: "Lawyer" },
      { sequence: 8, title: "Barbarian" },
      { sequence: 7, title: "Briber" },
      { sequence: 6, title: "Baron of Corruption" },
      { sequence: 5, title: "Mentor of Disorder" },
      { sequence: 4, title: "Earl of the Fallen" },
      { sequence: 0, title: "Black Emperor" },
    ],
  },
  {
    cardKey: "hierophant",
    pathway: "Sailor",
    cardName: "Tyrant",
    seq0: "Tyrant",
    summary: "You face storms head-on with bold presence, trusting raw momentum and decisive nerve over endless hesitation.",
    actingPrinciple: "Hold the helm steady when the sky cracks open.",
    traits: ["Decisiveness", "Force", "Endurance"],
    ladder: [
      { sequence: 9, title: "Sailor" },
      { sequence: 8, title: "Folk of Rage" },
      { sequence: 7, title: "Seafarer" },
      { sequence: 6, title: "Wind-blessed" },
      { sequence: 5, title: "Ocean Songster" },
      { sequence: 4, title: "Cataclysmic Interrer" },
      { sequence: 0, title: "Tyrant" },
    ],
  },
  {
    cardKey: "lovers",
    pathway: "Marauder",
    cardName: "Error",
    seq0: "Error",
    summary: "Your eye catches tiny flaws and clever shortcuts everyone else walks right past, turning blind spots into leverage.",
    actingPrinciple: "Find the missing piece before anyone notices it moved.",
    traits: ["Cleverness", "Timing", "Audacity"],
    ladder: [
      { sequence: 9, title: "Marauder" },
      { sequence: 8, title: "Swindler" },
      { sequence: 7, title: "Cryptologist" },
      { sequence: 6, title: "Prometheus" },
      { sequence: 5, title: "Dream Stealer" },
      { sequence: 4, title: "Parasite" },
      { sequence: 0, title: "Error" },
    ],
  },
  {
    cardKey: "chariot",
    pathway: "Hunter",
    cardName: "Red Priest",
    seq0: "Red Priest",
    summary: "You thrive in high-stakes planning—reading terrain, rallying allies, and turning tension into decisive momentum.",
    actingPrinciple: "Choose the ground before lighting the spark.",
    traits: ["Tactics", "Boldness", "Rivalry"],
    ladder: [
      { sequence: 9, title: "Hunter" },
      { sequence: 8, title: "Provoker" },
      { sequence: 7, title: "Pyromaniac" },
      { sequence: 6, title: "Conspirer" },
      { sequence: 5, title: "Reaper" },
      { sequence: 4, title: "Iron-blooded Knight" },
      { sequence: 0, title: "Red Priest" },
    ],
  },
  {
    cardKey: "strength",
    pathway: "Warrior",
    cardName: "Twilight Giant",
    seq0: "Twilight Giant",
    summary: "Dependable and resolute, you stand firm when pressure builds—preferring honest effort and protecting those behind you.",
    actingPrinciple: "Stay upright when the light fades and the weight grows heavy.",
    traits: ["Resolve", "Protection", "Discipline"],
    ladder: [
      { sequence: 9, title: "Warrior" },
      { sequence: 8, title: "Pugilist" },
      { sequence: 7, title: "Weapon Master" },
      { sequence: 6, title: "Dawn Paladin" },
      { sequence: 5, title: "Guardian" },
      { sequence: 4, title: "Demon Hunter" },
      { sequence: 0, title: "Twilight Giant" },
    ],
  },
  {
    cardKey: "hermit",
    pathway: "Mystery Pryer",
    cardName: "Hermit",
    seq0: "Hermit",
    summary: "You are pulled toward hidden patterns, rare lore, and hard questions—always checking the footnote others skip.",
    actingPrinciple: "Seek truth carefully, but do not pry recklessly into what burns.",
    traits: ["Inquiry", "Pattern recognition", "Lore"],
    ladder: [
      { sequence: 9, title: "Mystery Pryer" },
      { sequence: 8, title: "Melee Scholar" },
      { sequence: 7, title: "Warlock" },
      { sequence: 6, title: "Scrolls Professor" },
      { sequence: 5, title: "Constellations Master" },
      { sequence: 4, title: "Mysticologist" },
      { sequence: 0, title: "Hermit" },
    ],
  },
  {
    cardKey: "wheel",
    pathway: "Monster",
    cardName: "Wheel of Fortune",
    seq0: "Wheel of Fortune",
    summary: "You ride timing and coincidence with eerie accuracy, trusting subtle shifts in mood and fortune over rigid plans.",
    actingPrinciple: "Step lightly with luck; never force a turn that has not arrived.",
    traits: ["Intuition", "Timing", "Fluidity"],
    ladder: [
      { sequence: 9, title: "Monster" },
      { sequence: 8, title: "Robot" },
      { sequence: 7, title: "Lucky One" },
      { sequence: 6, title: "Calamity Priest" },
      { sequence: 5, title: "Winner" },
      { sequence: 4, title: "Misfortune Mage" },
      { sequence: 0, title: "Wheel of Fortune" },
    ],
  },
  {
    cardKey: "justice",
    pathway: "Arbiter",
    cardName: "Justiciar",
    seq0: "Justiciar",
    summary: "Fair boundaries and clear standards anchor everything you do. When order breaks down, people look to you to draw the line.",
    actingPrinciple: "Speak the rule plainly and hold yourself to it first.",
    traits: ["Fairness", "Firmness", "Structure"],
    ladder: [
      { sequence: 9, title: "Arbiter" },
      { sequence: 8, title: "Sheriff" },
      { sequence: 7, title: "Interrogator" },
      { sequence: 6, title: "Judge" },
      { sequence: 5, title: "Disciplinary Paladin" },
      { sequence: 4, title: "Imperative Mage" },
      { sequence: 0, title: "Justiciar" },
    ],
  },
  {
    cardKey: "hanged",
    pathway: "Secrets Suppliant",
    cardName: "Hanged Man",
    seq0: "Hanged Man",
    summary: "You are willing to endure discomfort and sacrifice to reach deeper understanding, listening closely to what others avoid.",
    actingPrinciple: "Bear the weight of what you hear without losing yourself to it.",
    traits: ["Devotion", "Depth", "Endurance"],
    ladder: [
      { sequence: 9, title: "Secrets Suppliant" },
      { sequence: 8, title: "Listener" },
      { sequence: 7, title: "Shadow Ascetic" },
      { sequence: 6, title: "Rose Bishop" },
      { sequence: 5, title: "Shepherd" },
      { sequence: 4, title: "Black Knight" },
      { sequence: 0, title: "Hanged Man" },
    ],
  },
  {
    cardKey: "death",
    pathway: "Corpse Collector",
    cardName: "Death",
    seq0: "Death",
    summary: "Quiet, unsentimental, and composed around endings—you help lay finished chapters to rest so everyone else can move on.",
    actingPrinciple: "Honor what has ended with calm respect and let it stay at rest.",
    traits: ["Stillness", "Acceptance", "Solemnity"],
    ladder: [
      { sequence: 9, title: "Corpse Collector" },
      { sequence: 8, title: "Gravedigger" },
      { sequence: 7, title: "Spirit Medium" },
      { sequence: 6, title: "Spirit Guide" },
      { sequence: 5, title: "Gatekeeper" },
      { sequence: 4, title: "Undying" },
      { sequence: 0, title: "Death" },
    ],
  },
  {
    cardKey: "temperance",
    pathway: "Prisoner",
    cardName: "Chained",
    seq0: "Chained",
    summary: "You wrestle strongly with impulse and freedom alike—balancing strict self-restraint against sudden bursts of intensity.",
    actingPrinciple: "Hold the chain loosely enough to breathe, tightly enough to stay true.",
    traits: ["Restraint", "Tension", "Willpower"],
    ladder: [
      { sequence: 9, title: "Prisoner" },
      { sequence: 8, title: "Lunatic" },
      { sequence: 7, title: "Werewolf" },
      { sequence: 6, title: "Zombie" },
      { sequence: 5, title: "Wraith" },
      { sequence: 4, title: "Puppet" },
      { sequence: 0, title: "Chained" },
    ],
  },
  {
    cardKey: "devil",
    pathway: "Criminal",
    cardName: "Abyss",
    seq0: "Abyss",
    summary: "You face raw ambition, desire, and shadow honestly without sugarcoating—knowing how thin the line between control and appetite is.",
    actingPrinciple: "Recognize your own hunger clearly so it cannot command you from the dark.",
    traits: ["Candor", "Intensity", "Edge"],
    ladder: [
      { sequence: 9, title: "Criminal" },
      { sequence: 8, title: "Unwinged Angel" },
      { sequence: 7, title: "Serial Killer" },
      { sequence: 6, title: "Devil" },
      { sequence: 5, title: "Desire Apostle" },
      { sequence: 4, title: "Demon" },
      { sequence: 0, title: "Abyss" },
    ],
  },
  {
    cardKey: "tower",
    pathway: "Reader",
    cardName: "White Tower",
    seq0: "White Tower",
    summary: "Analytic, observant, and quick to synthesize clues—you love assembling scattered facts into one clear, indisputable picture.",
    actingPrinciple: "Read widely, deduce cleanly, and verify before speaking.",
    traits: ["Analysis", "Clarity", "Deduction"],
    ladder: [
      { sequence: 9, title: "Reader" },
      { sequence: 8, title: "Student of Ratiocination" },
      { sequence: 7, title: "Detective" },
      { sequence: 6, title: "Polymath" },
      { sequence: 5, title: "Mysticism Magister" },
      { sequence: 4, title: "Prophet" },
      { sequence: 0, title: "White Tower" },
    ],
  },
  {
    cardKey: "star",
    pathway: "Sleepless",
    cardName: "Darkness",
    seq0: "Darkness",
    summary: "You come alive when the world grows quiet. Calm, observant, and comforting, you keep watch through long nights.",
    actingPrinciple: "Bring hush and mercy to restless hours.",
    traits: ["Night focus", "Solace", "Vigilance"],
    ladder: [
      { sequence: 9, title: "Sleepless" },
      { sequence: 8, title: "Midnight Poet" },
      { sequence: 7, title: "Nightmare" },
      { sequence: 6, title: "Soul Assurer" },
      { sequence: 5, title: "Spirit Warlock" },
      { sequence: 4, title: "Nightwatcher" },
      { sequence: 0, title: "Darkness" },
    ],
  },
  {
    cardKey: "moon",
    pathway: "Apothecary",
    cardName: "Moon",
    seq0: "Moon",
    summary: "Drawn to remedies, small rituals, and patient care—you blend practical know-how with deep empathy for how things heal.",
    actingPrinciple: "Tend the living patiently; real cures take darkness, water, and time.",
    traits: ["Healing", "Patience", "Empathy"],
    ladder: [
      { sequence: 9, title: "Apothecary" },
      { sequence: 8, title: "Beast Tamer" },
      { sequence: 7, title: "Vampire" },
      { sequence: 6, title: "Potions Professor" },
      { sequence: 5, title: "Scarlet Scholar" },
      { sequence: 4, title: "Shaman King" },
      { sequence: 0, title: "Moon" },
    ],
  },
  {
    cardKey: "sun",
    pathway: "Bard",
    cardName: "Sun",
    seq0: "Sun",
    summary: "Warmth, conviction, and plain honesty set you apart. Your encouragement steadies doubtful rooms and cuts through gloom.",
    actingPrinciple: "Stand openly in the light and sing what lifts the weary.",
    traits: ["Warmth", "Clarity", "Conviction"],
    ladder: [
      { sequence: 9, title: "Bard" },
      { sequence: 8, title: "Light Suppliant" },
      { sequence: 7, title: "Solar High Priest" },
      { sequence: 6, title: "Notary" },
      { sequence: 5, title: "Priest of Light" },
      { sequence: 4, title: "Unshadowed" },
      { sequence: 0, title: "Sun" },
    ],
  },
  {
    cardKey: "judgement",
    pathway: "Spectator",
    cardName: "Visionary",
    seq0: "Visionary",
    summary: "You quietly read the room long before anyone else speaks, spotting unspoken motives while keeping your own poise intact.",
    actingPrinciple: "Watch from the seats—never mistake yourself for the actor on stage.",
    traits: ["Insight", "Detachment", "Psychology"],
    ladder: [
      { sequence: 9, title: "Spectator" },
      { sequence: 8, title: "Telepathist" },
      { sequence: 7, title: "Psychiatrist" },
      { sequence: 6, title: "Hypnotist" },
      { sequence: 5, title: "Dreamwalker" },
      { sequence: 4, title: "Manipulator" },
      { sequence: 0, title: "Visionary" },
    ],
  },
  {
    cardKey: "world",
    pathway: "Mother",
    cardName: "Mother",
    seq0: "Mother",
    summary: "Patient, grounded, and fiercely nurturing—you think in seasons, helping ideas, gardens, and communities take lasting root.",
    actingPrinciple: "Nourish what grows with steady hands and trust the cycle of harvest.",
    traits: ["Growth", "Steadiness", "Care"],
    ladder: [
      { sequence: 9, title: "Planter" },
      { sequence: 8, title: "Doctor" },
      { sequence: 7, title: "Harvest Priest" },
      { sequence: 6, title: "Biologist" },
      { sequence: 5, title: "Druid" },
      { sequence: 4, title: "Classical Alchemist" },
      { sequence: 0, title: "Mother" },
    ],
  },
];

export interface QuizOption {
  label: string;
  weights: Partial<Record<string, number>>;
  depth?: number;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "room",
    prompt: "You step into a tense Victorian parlor where everyone is hiding something. What do you do first?",
    options: [
      {
        label: "Take a quiet corner and watch body language before saying a word.",
        weights: { judgement: 3, star: 2, fool: 1 },
      },
      {
        label: "Ask one disarming question to spot where the story cracks.",
        weights: { tower: 3, lovers: 2, emperor: 1 },
      },
      {
        label: "Warm the mood with candor so people drop their guard.",
        weights: { sun: 3, moon: 1, world: 2 },
      },
      {
        label: "Check the exits, the clock, and who holds the leverage.",
        weights: { chariot: 3, magician: 2, empress: 1 },
      },
    ],
  },
  {
    id: "gift",
    prompt: "If you could wake up tomorrow with one quiet gift, which would you pick?",
    options: [
      {
        label: "Seeing one minute into the future before making a choice.",
        weights: { fool: 3, wheel: 2, hermit: 1 },
      },
      {
        label: "Opening any locked door—literal or figurative—without leaving a mark.",
        weights: { magician: 3, lovers: 2, empress: 1 },
      },
      {
        label: "Understanding how any machine, clue, or system fits together.",
        weights: { priestess: 3, tower: 2, emperor: 1 },
      },
      {
        label: "Bringing immediate calm, healing, or rest to a troubled mind.",
        weights: { moon: 3, star: 2, world: 1 },
      },
    ],
  },
  {
    id: "conflict",
    prompt: "When someone breaks an important promise, how do you handle it?",
    options: [
      {
        label: "State the boundary plainly and hold them to the agreement.",
        weights: { justice: 3, emperor: 2, strength: 1 },
      },
      {
        label: "Confront the storm head-on and clear the air fast.",
        weights: { hierophant: 3, chariot: 2, devil: 1 },
      },
      {
        label: "Study the flaw in their plan and turn the mistake into an advantage.",
        weights: { lovers: 3, emperor: 2, empress: 2 },
      },
      {
        label: "Accept that the chapter has ended and quietly close the door.",
        weights: { death: 3, star: 2, temperance: 1 },
      },
    ],
  },
  {
    id: "hour",
    prompt: "Which hour feels most like your own?",
    options: [
      {
        label: "High noon—bright, honest, and nothing left in shadow.",
        weights: { sun: 3, strength: 1, justice: 1 },
      },
      {
        label: "Deep midnight—still, watchful, and full of unspoken thoughts.",
        weights: { star: 3, hermit: 2, death: 2 },
      },
      {
        label: "Blood-red dusk—sharp, electric, and full of change.",
        weights: { moon: 2, devil: 3, empress: 2 },
      },
      {
        label: "Early morning mist—when the whole day feels unwritten.",
        weights: { wheel: 3, fool: 2, world: 2 },
      },
    ],
  },
  {
    id: "tool",
    prompt: "Pick a single emblem to keep inside your coat pocket.",
    options: [
      {
        label: "A silver coin that always seems to land on the turn you need.",
        weights: { wheel: 3, fool: 2, magician: 1 },
      },
      {
        label: "A worn leather notebook filled with annotations and ciphers.",
        weights: { hermit: 3, tower: 2, priestess: 2 },
      },
      {
        label: "An iron medallion reminding you to hold your line.",
        weights: { strength: 3, justice: 2, temperance: 2 },
      },
      {
        label: "A vial of bitter herbs pressed with dried silver petals.",
        weights: { moon: 3, world: 2, hanged: 1 },
      },
    ],
  },
  {
    id: "shadow",
    prompt: "Which personal temptation is hardest to guard against?",
    options: [
      {
        label: "Digging too deep into a secret even after it starts costing you peace.",
        weights: { hermit: 2, hanged: 3, devil: 1 },
      },
      {
        label: "Keeping everything tightly bottled up until something snaps.",
        weights: { temperance: 3, death: 2, strength: 1 },
      },
      {
        label: "Testing rules and pushing luck just to see what happens.",
        weights: { lovers: 2, hierophant: 2, magician: 1, devil: 2 },
      },
      {
        label: "Carrying everyone else's burdens as though only you can hold them.",
        weights: { world: 2, sun: 1, strength: 2, hanged: 1 },
      },
    ],
  },
  {
    id: "acting",
    prompt: "A potion's acting principle asks you to live its role without losing yourself. How strictly do you follow it?",
    options: [
      {
        label: "I am still learning the basics—steady steps over risky leaps.",
        weights: { fool: 1, world: 1, priestess: 1 },
        depth: 0,
      },
      {
        label: "I practice consistently every day until the role feels natural.",
        weights: { justice: 1, strength: 1, moon: 1 },
        depth: 1,
      },
      {
        label: "I test my limits in real crises where acting actually costs something.",
        weights: { chariot: 1, hanged: 1, hierophant: 1 },
        depth: 2,
      },
      {
        label: "I keep an iron anchor inside my mind so I can walk near the abyss intact.",
        weights: { judgement: 1, temperance: 1, star: 1 },
        depth: 3,
      },
    ],
  },
  {
    id: "madness",
    prompt: "Whispers from beyond offer faster advancement if you surrender a slice of certainty. Your answer?",
    options: [
      {
        label: "Refuse outright—sanctuary and sanity come before shortcuts.",
        weights: { sun: 1, death: 1, world: 1 },
        depth: 0,
      },
      {
        label: "Note the clue, verify it twice, and stay grounded.",
        weights: { tower: 1, priestess: 1, justice: 1 },
        depth: 1,
      },
      {
        label: "Listen carefully from a safe margin—information is power.",
        weights: { hermit: 1, judgement: 1, fool: 1 },
        depth: 2,
      },
      {
        label: "Accept the weight knowingly and bind it beneath your own will.",
        weights: { emperor: 1, hanged: 1, devil: 1 },
        depth: 3,
      },
    ],
  },
];

export interface PathwayQuizResult {
  date: string;
  cardKey: string;
  sequence: number;
  sequenceTitle: string;
  runnersUp: string[];
}

export function computePathwayResult(
  answers: number[]
): PathwayQuizResult {
  const scores: Record<string, number> = {};
  PATHWAY_PROFILES.forEach((profile) => {
    scores[profile.cardKey] = 0;
  });

  let depthSum = 0;
  QUIZ_QUESTIONS.forEach((question, index) => {
    const chosenIndex = answers[index];
    const option = question.options[chosenIndex];
    if (!option) return;
    Object.entries(option.weights).forEach(([key, weight]) => {
      if (weight) {
        scores[key] = (scores[key] || 0) + weight;
      }
    });
    if (typeof option.depth === "number") {
      depthSum += option.depth;
    }
  });

  const ranked = [...PATHWAY_PROFILES].sort(
    (a, b) => (scores[b.cardKey] || 0) - (scores[a.cardKey] || 0)
  );
  const top = ranked[0];

  // Map depthSum (0..6) onto the canonical pathway ladder steps (Seq 9 -> Seq 4)
  const targetSequence =
    depthSum >= 6 ? 4 : depthSum >= 5 ? 5 : depthSum >= 3 ? 6 : depthSum >= 2 ? 7 : depthSum >= 1 ? 8 : 9;
  const matchedStep =
    top.ladder.find((step) => step.sequence === targetSequence) || top.ladder[0];

  return {
    date: new Date().toISOString(),
    cardKey: top.cardKey,
    sequence: matchedStep.sequence,
    sequenceTitle: matchedStep.title,
    runnersUp: ranked.slice(1, 3).map((p) => p.cardKey),
  };
}

import type { LoreCategory, LoreEntry } from "../types";
import { BLASPHEMY_CARDS } from "./blasphemy";

export const LORE_CATEGORIES: Array<"All" | LoreCategory> = [
  "All",
  "Journey",
  "Archetypes",
  "Virtues",
  "Trials",
  "Celestial",
];

export const LORE_ENTRIES: LoreEntry[] = [
  {
    "id": "rws-fool",
    "title": "The Fool",
    "real_image": "/lore/rws-fool.jpg",
    "category": "Journey",
    "lore_description": "A young traveller in a flowered tunic stands at the edge of a cliff, a white rose in one hand and a small bundle over his shoulder. A white dog leaps at his heels.\n\nIn early Italian decks this figure was a ragged beggar. Pamela Colman Smith turned him into a bright dreamer, and that is how most readers know him today.",
    "deck": "rws",
    "card_key": "fool"
  },
  {
    "id": "rws-magician",
    "title": "The Magician",
    "real_image": "/lore/rws-magician.jpg",
    "category": "Archetypes",
    "lore_description": "One hand lifts a wand to the sky and the other points to the earth. A cup, sword, wand and pentacle, the four suits, wait on his table, and a figure of eight floats above his head.\n\nOlder decks showed a street conjurer at a stall. Waite recast him as a ritual magician, carrying power from above into the world below.",
    "deck": "rws",
    "card_key": "magician"
  },
  {
    "id": "rws-priestess",
    "title": "The High Priestess",
    "real_image": "/lore/rws-priestess.jpg",
    "category": "Archetypes",
    "lore_description": "She sits between a dark pillar marked B and a pale one marked J, for Boaz and Jachin, the pillars of Solomon's Temple. A scroll lettered TORA is half hidden in her robe and a crescent moon rests at her feet.\n\nBefore Waite's deck she was usually the Popess. The pomegranate veil behind her suggests knowledge that is not given all at once.",
    "deck": "rws",
    "card_key": "priestess"
  },
  {
    "id": "rws-empress",
    "title": "The Empress",
    "real_image": "/lore/rws-empress.jpg",
    "category": "Archetypes",
    "lore_description": "The Empress rests on cushions in a field of ripe grain, with a forest behind her. She wears a crown of stars, and the heart-shaped shield beside her carries the sign of Venus.\n\nEarlier empresses were stiff imperial portraits. Smith moved her outdoors, making her a figure of nature, care and abundance.",
    "deck": "rws",
    "card_key": "empress"
  },
  {
    "id": "rws-emperor",
    "title": "The Emperor",
    "real_image": "/lore/rws-emperor.jpg",
    "category": "Archetypes",
    "lore_description": "An old ruler sits on a stone throne carved with rams' heads, a sign of Aries. Armour shows beneath his red robe, and bare mountains rise behind him.\n\nPlaced beside the Empress he makes a pair of opposites: stone and grain, law and growth.",
    "deck": "rws",
    "card_key": "emperor"
  },
  {
    "id": "rws-hierophant",
    "title": "The Hierophant",
    "real_image": "/lore/rws-hierophant.jpg",
    "category": "Archetypes",
    "lore_description": "A religious teacher in a triple crown raises his hand in blessing over two kneeling followers. Crossed keys lie at his feet.\n\nThe card was long called the Pope. The title Hierophant comes from ancient Greece, where it named the priest who revealed the sacred mysteries at Eleusis.",
    "deck": "rws",
    "card_key": "hierophant"
  },
  {
    "id": "rws-lovers",
    "title": "The Lovers",
    "real_image": "/lore/rws-lovers.jpg",
    "category": "Journey",
    "lore_description": "A man and a woman stand beneath a great angel. Behind her is a fruit tree with a serpent, and behind him a tree of flames, echoing the Garden of Eden.\n\nOlder decks showed a man between two women with Cupid overhead. Waite replaced that scene, shifting the card from choosing a partner towards love and openness.",
    "deck": "rws",
    "card_key": "lovers"
  },
  {
    "id": "rws-chariot",
    "title": "The Chariot",
    "real_image": "/lore/rws-chariot.jpg",
    "category": "Journey",
    "lore_description": "An armoured prince stands under a canopy of stars, with a city behind him. Two sphinxes, one black and one white, rest before the chariot.\n\nHe holds no reins, so readers often say he steers by will alone. The sphinxes replaced the horses of older decks, an idea taken from the occultist Eliphas Levi.",
    "deck": "rws",
    "card_key": "chariot"
  },
  {
    "id": "rws-strength",
    "title": "Strength",
    "real_image": "/lore/rws-strength.jpg",
    "category": "Virtues",
    "lore_description": "A woman in white, garlanded with flowers, calmly closes the mouth of a lion. The figure of eight above her head is the same one the Magician wears.\n\nStrength was traditionally number XI. Waite exchanged it with Justice and made it VIII, which fits the order of the zodiac, with Leo here and Libra at XI.",
    "deck": "rws",
    "card_key": "strength"
  },
  {
    "id": "rws-hermit",
    "title": "The Hermit",
    "real_image": "/lore/rws-hermit.jpg",
    "category": "Archetypes",
    "lore_description": "An old man in a grey cloak stands alone on a snowy height. He leans on a staff and holds up a lantern with a six-pointed star inside.\n\nIn some of the earliest decks he carried an hourglass and stood for Time. The hourglass later became a lamp, and the card became one of searching and wisdom.",
    "deck": "rws",
    "card_key": "hermit"
  },
  {
    "id": "rws-wheel",
    "title": "Wheel of Fortune",
    "real_image": "/lore/rws-wheel.jpg",
    "category": "Journey",
    "lore_description": "A sphinx sits on top of an orange wheel while a snake descends and a jackal-headed figure rises. The letters on the wheel can be read as TARO or ROTA, Latin for wheel, with the Hebrew letters of the divine name between them.\n\nFour winged creatures read books in the corners. They are the same four that surround the World.",
    "deck": "rws",
    "card_key": "wheel"
  },
  {
    "id": "rws-justice",
    "title": "Justice",
    "real_image": "/lore/rws-justice.jpg",
    "category": "Virtues",
    "lore_description": "Justice sits between two pillars with a raised sword in one hand and balanced scales in the other. A purple curtain hangs behind the throne.\n\nShe is one of the classical virtues found in tarot from its early days. She wears no blindfold here, so she sees exactly what she judges.",
    "deck": "rws",
    "card_key": "justice"
  },
  {
    "id": "rws-hanged",
    "title": "The Hanged Man",
    "real_image": "/lore/rws-hanged.jpg",
    "category": "Trials",
    "lore_description": "A man hangs by one foot from a living, T-shaped tree. His free leg is crossed behind the other, and a halo shines around his peaceful face.\n\nIn Renaissance Italy, traitors were pictured hanging this way as a public shaming. Waite's glowing version turns punishment into willing surrender and insight.",
    "deck": "rws",
    "card_key": "hanged"
  },
  {
    "id": "rws-death",
    "title": "Death",
    "real_image": "/lore/rws-death.jpg",
    "category": "Trials",
    "lore_description": "A skeleton in black armour rides a white horse and carries a black flag with a white rose. A king has already fallen, while a bishop, a young woman and a child face the rider.\n\nFar behind them the sun sits between two towers. Smith placed light on the horizon, a reminder that the card speaks of change as well as endings.",
    "deck": "rws",
    "card_key": "death"
  },
  {
    "id": "rws-temperance",
    "title": "Temperance",
    "real_image": "/lore/rws-temperance.jpg",
    "category": "Virtues",
    "lore_description": "A winged angel pours water between two cups, with one foot on land and one in the pool. Yellow irises grow at the water's edge and a path leads to a glowing crown of light.\n\nTemperance once meant mixing water with wine. The virtue is about finding the right blend, not going without.",
    "deck": "rws",
    "card_key": "temperance"
  },
  {
    "id": "rws-devil",
    "title": "The Devil",
    "real_image": "/lore/rws-devil.jpg",
    "category": "Trials",
    "lore_description": "A horned, bat-winged figure crouches above a man and a woman in chains. An upside-down pentagram marks his forehead.\n\nThe scene is a dark mirror of the Lovers. Look at the chains: they hang loosely around the couple's necks, so they could lift them off.",
    "deck": "rws",
    "card_key": "devil"
  },
  {
    "id": "rws-tower",
    "title": "The Tower",
    "real_image": "/lore/rws-tower.jpg",
    "category": "Trials",
    "lore_description": "Lightning strikes a tower on a rocky peak and throws a golden crown from its top. Two people fall as flames burst from the windows.\n\nThe card has carried several names over the centuries, including the House of God and Fire. Many people see an echo of the Tower of Babel.",
    "deck": "rws",
    "card_key": "tower"
  },
  {
    "id": "rws-star",
    "title": "The Star",
    "real_image": "/lore/rws-star.jpg",
    "category": "Celestial",
    "lore_description": "A woman kneels by a pool and pours water from two jugs, one onto the land and one back into the water. One great star shines above her with seven smaller ones, and a bird sits in the tree behind.\n\nComing straight after the Tower, she is often read as the calm and hope that follow a storm.",
    "deck": "rws",
    "card_key": "star"
  },
  {
    "id": "rws-moon",
    "title": "The Moon",
    "real_image": "/lore/rws-moon.jpg",
    "category": "Celestial",
    "lore_description": "A dog and a wolf howl at the moon while a crayfish climbs out of a pool. A path winds between two towers and into the distance.\n\nThe two animals are often read as the tame and wild sides of the mind. The path is there, but moonlight never shows all of it.",
    "deck": "rws",
    "card_key": "moon"
  },
  {
    "id": "rws-sun",
    "title": "The Sun",
    "real_image": "/lore/rws-sun.jpg",
    "category": "Celestial",
    "lore_description": "A joyful child rides a white horse beneath a huge sun, with a long red banner flying. Sunflowers look over the wall behind.\n\nMost older French decks showed two children instead. The single rider makes this one of the most openly happy cards in the deck.",
    "deck": "rws",
    "card_key": "sun"
  },
  {
    "id": "rws-judgement",
    "title": "Judgement",
    "real_image": "/lore/rws-judgement.jpg",
    "category": "Journey",
    "lore_description": "An angel sounds a trumpet hung with a red cross banner, and people rise from their coffins with open arms. Icy mountains stand in the distance.\n\nThe scene comes from Christian images of the Last Judgement. Readers usually take it as a wake-up call instead of a verdict.",
    "deck": "rws",
    "card_key": "judgement"
  },
  {
    "id": "rws-world",
    "title": "The World",
    "real_image": "/lore/rws-world.jpg",
    "category": "Journey",
    "lore_description": "A dancer wrapped in a flowing scarf floats inside a green wreath, holding a wand in each hand. A human, an eagle, a bull and a lion look out from the corners.\n\nThose four come from biblical visions and later stood for the four Evangelists. This is the last numbered card, where the Fool's journey comes full circle.",
    "deck": "rws",
    "card_key": "world"
  },
  {
    "id": "marseille-fool",
    "title": "Le Mat",
    "real_image": "/lore/marseille-fool.jpg",
    "category": "Journey",
    "lore_description": "A bearded wanderer in a jester's collar walks with a staff, a bag on a stick over his shoulder and an animal at his leg. He has no number.\n\nThis printing calls him Le Fol, the Fool, although most Marseille decks say Le Mat. In the original card game he was a special card that excused you from following suit.",
    "deck": "marseille",
    "card_key": "fool"
  },
  {
    "id": "marseille-magician",
    "title": "Le Bateleur",
    "real_image": "/lore/marseille-magician.jpg",
    "category": "Archetypes",
    "lore_description": "A street performer in a wide-brimmed hat stands behind a table scattered with small objects and holds up a wand.\n\nA bateleur was a travelling entertainer who worked fairs and markets. Long before he became a wizard, he was a man with quick hands and a good story.",
    "deck": "marseille",
    "card_key": "magician"
  },
  {
    "id": "marseille-priestess",
    "title": "La Papesse",
    "real_image": "/lore/marseille-priestess.jpg",
    "category": "Archetypes",
    "lore_description": "A crowned woman in red robes sits with an open book. The title on this old card is oddly spelled La Pances.\n\nThe Female Pope is often linked to the medieval legend of Pope Joan, a woman said to have ruled the Church in disguise. Some later decks replaced her to avoid causing offence.",
    "deck": "marseille",
    "card_key": "priestess"
  },
  {
    "id": "marseille-empress",
    "title": "L'Impératrice",
    "real_image": "/lore/marseille-empress.jpg",
    "category": "Archetypes",
    "lore_description": "The Empress faces us directly, with a sceptre in one hand and an eagle shield at her side. The high back of her throne looks a little like wings.\n\nThe eagle was the emblem of the Holy Roman Empire, so people of the time would have recognised a real political power.",
    "deck": "marseille",
    "card_key": "empress"
  },
  {
    "id": "marseille-emperor",
    "title": "L'Empereur",
    "real_image": "/lore/marseille-emperor.jpg",
    "category": "Archetypes",
    "lore_description": "The Emperor sits in profile with his legs crossed, holding a tall sceptre. An eagle shield rests by his seat.\n\nHis number is written IIII, not IV, the older style that Marseille cards keep throughout. Together with the Empress, he forms a matching pair of rulers.",
    "deck": "marseille",
    "card_key": "emperor"
  },
  {
    "id": "marseille-hierophant",
    "title": "Le Pape",
    "real_image": "/lore/marseille-hierophant.jpg",
    "category": "Archetypes",
    "lore_description": "The Pope wears his triple crown and holds a staff, while small figures gather below him.\n\nHe was a familiar figure of the social order, ranked just above the Emperor. That order reflects an old argument about whether Church or crown came first.",
    "deck": "marseille",
    "card_key": "hierophant"
  },
  {
    "id": "marseille-lovers",
    "title": "L'Amoureux",
    "real_image": "/lore/marseille-lovers.jpg",
    "category": "Journey",
    "lore_description": "A young man stands between two women while Cupid aims an arrow from a burst of light above.\n\nThe title means the Lover, just one person. Many readers see a choice between two paths, while others see a couple being joined by a third person. The card never says which.",
    "deck": "marseille",
    "card_key": "lovers"
  },
  {
    "id": "marseille-chariot",
    "title": "Le Chariot",
    "real_image": "/lore/marseille-chariot.jpg",
    "category": "Journey",
    "lore_description": "A crowned driver stands in a canopied chariot pulled by two horses.\n\nThe image recalls the triumphal parades of ancient Rome, which Renaissance cities loved to copy. The word trump itself comes from triumph, so this card carries the spirit of the whole set.",
    "deck": "marseille",
    "card_key": "chariot"
  },
  {
    "id": "marseille-strength",
    "title": "La Force",
    "real_image": "/lore/marseille-strength.jpg",
    "category": "Virtues",
    "lore_description": "A woman in a sweeping hat holds the jaws of a lion that leans against her skirt. In the Marseille order, Strength is number XI.\n\nThe words F. P. Le Trange run down the side of this card. They are usually read as a note that the deck was made for sale abroad.",
    "deck": "marseille",
    "card_key": "strength"
  },
  {
    "id": "marseille-hermit",
    "title": "L'Ermite",
    "real_image": "/lore/marseille-hermit.jpg",
    "category": "Archetypes",
    "lore_description": "A bearded old man wrapped in a heavy blue cloak leans on a red staff and raises a lantern beside his hood.\n\nHis number is written VIIII. The lamp has reminded many people of Diogenes, the Greek philosopher said to have carried a light by day in search of an honest person.",
    "deck": "marseille",
    "card_key": "hermit"
  },
  {
    "id": "marseille-wheel",
    "title": "La Roue de Fortune",
    "real_image": "/lore/marseille-wheel.jpg",
    "category": "Journey",
    "lore_description": "Strange creatures cling to a turning wheel while a crowned one sits on top.\n\nFortune's wheel was one of the best-known images of the Middle Ages. It warned kings and beggars alike that whoever rises may fall, and whoever falls may rise again.",
    "deck": "marseille",
    "card_key": "wheel"
  },
  {
    "id": "marseille-justice",
    "title": "La Justice",
    "real_image": "/lore/marseille-justice.jpg",
    "category": "Virtues",
    "lore_description": "Justice sits facing us with a sword in one hand and scales in the other.\n\nIn the Marseille order she is number VIII, before the Hermit. Her steady, straight-on gaze stands out in a deck where many figures look to one side.",
    "deck": "marseille",
    "card_key": "justice"
  },
  {
    "id": "marseille-hanged",
    "title": "Le Pendu",
    "real_image": "/lore/marseille-hanged.jpg",
    "category": "Trials",
    "lore_description": "A man hangs upside down by one foot between two trees with their branches cut off. His hands are out of sight behind his back.\n\nHis face is calm, which has puzzled people for centuries. On this printing even his number is reversed, written IIX instead of XII.",
    "deck": "marseille",
    "card_key": "hanged"
  },
  {
    "id": "marseille-death",
    "title": "L'Arcane sans nom",
    "real_image": "/lore/marseille-death.jpg",
    "category": "Trials",
    "lore_description": "A skeleton swings a scythe over dark ground scattered with remains.\n\nThe card has its number, XIII, but no title, and that is how it became known as the nameless arcanum. A common explanation is that nobody wished to print the word Death. New growth is often pointed out in the soil below.",
    "deck": "marseille",
    "card_key": "death"
  },
  {
    "id": "marseille-temperance",
    "title": "Tempérance",
    "real_image": "/lore/marseille-temperance.jpg",
    "category": "Virtues",
    "lore_description": "A winged woman in red and blue pours liquid from one jug to another.\n\nEarlier Temperance figures had no wings, so the Marseille pattern made her an angel. She follows Death, a gentle pause of healing after the hardest card.",
    "deck": "marseille",
    "card_key": "temperance"
  },
  {
    "id": "marseille-devil",
    "title": "Le Diable",
    "real_image": "/lore/marseille-devil.jpg",
    "category": "Trials",
    "lore_description": "A bat-winged devil stands on a small pedestal with two horned helpers tied to it below. This version has a second face on his belly.\n\nMedieval artists often gave devils extra faces to show a being ruled by appetite. The scene is meant to be both frightening and a little absurd.",
    "deck": "marseille",
    "card_key": "devil"
  },
  {
    "id": "marseille-tower",
    "title": "La Maison Dieu",
    "real_image": "/lore/marseille-tower.jpg",
    "category": "Trials",
    "lore_description": "A blast from the sky knocks the crown off a brick tower as two people tumble to the ground. Coloured balls fill the air.\n\nThe title means House of God, a name also used for hospitals in old France. Nobody knows for certain why the card is called that.",
    "deck": "marseille",
    "card_key": "tower"
  },
  {
    "id": "marseille-star",
    "title": "L'Étoile",
    "real_image": "/lore/marseille-star.jpg",
    "category": "Celestial",
    "lore_description": "A woman kneels and empties two jugs beneath a large star and seven smaller ones. A bird perches in a tree behind her.\n\nThe spelling here is Le Toille, close to the French word for cloth. Such slips are common in decks cut by hand into wood.",
    "deck": "marseille",
    "card_key": "star"
  },
  {
    "id": "marseille-moon",
    "title": "La Lune",
    "real_image": "/lore/marseille-moon.jpg",
    "category": "Celestial",
    "lore_description": "A moon with a face hangs over two dogs and a pair of towers. Below them, a large crayfish waits in a pool.\n\nColoured drops float between the sky and the ground. Whether they are falling or being drawn upwards is one of the deck's small mysteries.",
    "deck": "marseille",
    "card_key": "moon"
  },
  {
    "id": "marseille-sun",
    "title": "Le Soleil",
    "real_image": "/lore/marseille-sun.jpg",
    "category": "Celestial",
    "lore_description": "Two children stand close together before a low wall under a bright sun with a human face.\n\nThey are often compared to the twins of Gemini. The drops around them echo the Moon card, but here the feeling is warmth and friendship.",
    "deck": "marseille",
    "card_key": "sun"
  },
  {
    "id": "marseille-judgement",
    "title": "Le Jugement",
    "real_image": "/lore/marseille-judgement.jpg",
    "category": "Journey",
    "lore_description": "An angel blows a trumpet with a cross on its banner while three people rise in prayer. One of them is seen from behind.\n\nPeople of the time knew this scene from church walls: the dead waking at the end of the world. On this card the mood is more hopeful than fearful.",
    "deck": "marseille",
    "card_key": "judgement"
  },
  {
    "id": "marseille-world",
    "title": "Le Monde",
    "real_image": "/lore/marseille-world.jpg",
    "category": "Journey",
    "lore_description": "A single figure stands inside an oval wreath, with an angel, an eagle, a lion and a bull around it.\n\nMedieval churches showed Christ framed in just this way, between symbols of the four Evangelists. This was the highest numbered trump in the game.",
    "deck": "marseille",
    "card_key": "world"
  },
  {
    "id": "thoth-fool",
    "title": "The Fool",
    "real_image": null,
    "category": "Journey",
    "lore_description": "A green-clad figure with horns bursts out of the card, surrounded by spiralling loops. A tiger bites at his leg, and a crocodile waits below.\n\nCrowley linked him to the element of air and to the Green Man of spring. He is less a careless traveller than the raw energy that exists before anything takes shape.",
    "deck": "thoth",
    "card_key": "fool"
  },
  {
    "id": "thoth-magician",
    "title": "The Magus",
    "real_image": null,
    "category": "Archetypes",
    "lore_description": "A slender golden figure balances in the air, juggling the tools of his craft. An ape reaches up behind him.\n\nThe card belongs to Mercury. The ape is the companion of Thoth, the Egyptian god of writing, and hints that every message gets a little distorted. Harris painted several versions of this card.",
    "deck": "thoth",
    "card_key": "magician"
  },
  {
    "id": "thoth-priestess",
    "title": "The Priestess",
    "real_image": null,
    "category": "Archetypes",
    "lore_description": "A veiled goddess sits behind a net of light with a bow across her lap. A camel, crystals and fruits appear below.\n\nHer planet is the Moon. The camel stands for the Hebrew letter Gimel, and for crossing the desert between ordinary life and the hidden source.",
    "deck": "thoth",
    "card_key": "priestess"
  },
  {
    "id": "thoth-empress",
    "title": "The Empress",
    "real_image": null,
    "category": "Archetypes",
    "lore_description": "The Empress sits in profile holding a lotus, surrounded by soft curves of blue and green. At her feet are a pelican with its young and a shield with a white eagle.\n\nShe belongs to Venus. The pelican was once believed to feed its chicks with its own blood, making it an old symbol of a mother's devotion.",
    "deck": "thoth",
    "card_key": "empress"
  },
  {
    "id": "thoth-emperor",
    "title": "The Emperor",
    "real_image": null,
    "category": "Archetypes",
    "lore_description": "Everything here burns red and gold. The ruler sits with his legs crossed between two great rams, with a lamb at his feet.\n\nThe card is linked to Aries. Crowley gave it a different Hebrew letter from most systems, exchanging it with the Star, a change that students of the deck still discuss.",
    "deck": "thoth",
    "card_key": "emperor"
  },
  {
    "id": "thoth-hierophant",
    "title": "The Hierophant",
    "real_image": null,
    "category": "Archetypes",
    "lore_description": "A massive teacher sits before a bull and elephants, while a dancing child appears in a star at his chest. A woman with a sword stands before him.\n\nThe bull marks the sign of Taurus. The child stands for Crowley's belief that a new spiritual age had begun, replacing older forms of religion.",
    "deck": "thoth",
    "card_key": "hierophant"
  },
  {
    "id": "thoth-lovers",
    "title": "The Lovers",
    "real_image": null,
    "category": "Journey",
    "lore_description": "A king and queen are married by a giant hooded figure, with children, a lion and an eagle in attendance. Cupid hovers above.\n\nThis is the royal wedding of alchemy, where opposites are joined to make something new. Its sign is Gemini, and its story continues in the card called Art.",
    "deck": "thoth",
    "card_key": "lovers"
  },
  {
    "id": "thoth-chariot",
    "title": "The Chariot",
    "real_image": null,
    "category": "Journey",
    "lore_description": "A knight in golden armour sits perfectly still, holding the Holy Grail like a spinning disc. Four sphinxes wait to pull his chariot.\n\nThe crab on his helmet marks the sign of Cancer. He is less a conqueror than a guardian, and his task is to carry the Grail.",
    "deck": "thoth",
    "card_key": "chariot"
  },
  {
    "id": "thoth-strength",
    "title": "Lust",
    "real_image": null,
    "category": "Virtues",
    "lore_description": "A woman leans back on a many-headed lion and lifts a glowing cup. She is Babalon, a figure from the Book of Revelation whom Crowley reimagined as holy.\n\nHe renamed Strength because he wanted a word for the joy of using one's power, not only the having of it. The card belongs to Leo.",
    "deck": "thoth",
    "card_key": "strength"
  },
  {
    "id": "thoth-hermit",
    "title": "The Hermit",
    "real_image": null,
    "category": "Archetypes",
    "lore_description": "A bent figure turns away from us, holding a lamp with the sun inside. Nearby are a serpent wrapped around an egg and Cerberus, the three-headed dog of the underworld.\n\nWheat fills the background, for the sign of Virgo. The Hermit walks through darkness as a guide, carrying the seed of new life.",
    "deck": "thoth",
    "card_key": "hermit"
  },
  {
    "id": "thoth-wheel",
    "title": "Fortune",
    "real_image": null,
    "category": "Journey",
    "lore_description": "A ten-spoked wheel spins in a violet storm of stars and lightning. A sphinx, a monkey-like Hermanubis and a crocodile-like Typhon ride on it.\n\nThe card belongs to Jupiter, the planet of luck. The three creatures stand for balance, rising and falling, each taking its turn.",
    "deck": "thoth",
    "card_key": "wheel"
  },
  {
    "id": "thoth-justice",
    "title": "Adjustment",
    "real_image": null,
    "category": "Virtues",
    "lore_description": "A masked woman balances on her toes and holds a great sword point down. Large scales hang on either side of her.\n\nCrowley felt that nature is exact but not just in the human sense, so he changed the name. The card belongs to Libra and shows balance as something always in motion.",
    "deck": "thoth",
    "card_key": "justice"
  },
  {
    "id": "thoth-hanged",
    "title": "The Hanged Man",
    "real_image": null,
    "category": "Trials",
    "lore_description": "A figure hangs from an ankh, with a serpent coiled around his foot and another below. His arms and legs form a cross and a triangle.\n\nThe card belongs to the element of water. Crowley saw this image of sacrifice as belonging to a past age, and treated it with some distance.",
    "deck": "thoth",
    "card_key": "hanged"
  },
  {
    "id": "thoth-death",
    "title": "Death",
    "real_image": null,
    "category": "Trials",
    "lore_description": "A skeleton wearing an Egyptian crown dances with a scythe, weaving threads in which new forms appear. A scorpion, a serpent and an eagle share the scene.\n\nThose three are the faces of Scorpio, from its lowest to its highest. Death here is an active dance that makes life as it unmakes it.",
    "deck": "thoth",
    "card_key": "death"
  },
  {
    "id": "thoth-temperance",
    "title": "Art",
    "real_image": null,
    "category": "Virtues",
    "lore_description": "A two-faced figure pours fire and water into a golden cauldron. A lion and an eagle stand beside it, their colours exchanged.\n\nArt means alchemy here. The figure is the couple from the Lovers, now joined into one being. The card belongs to Sagittarius and replaces Temperance.",
    "deck": "thoth",
    "card_key": "temperance"
  },
  {
    "id": "thoth-devil",
    "title": "The Devil",
    "real_image": null,
    "category": "Trials",
    "lore_description": "A smiling goat with huge spiral horns and a third eye stands before the trunk of a great tree. Small human forms can be seen in its roots.\n\nCrowley linked him to Pan and to Capricorn. He is not an evil being here but wild creative force, full of laughter and without shame.",
    "deck": "thoth",
    "card_key": "devil"
  },
  {
    "id": "thoth-tower",
    "title": "The Tower",
    "real_image": null,
    "category": "Trials",
    "lore_description": "A tower collapses into the flaming mouth below while an enormous eye looks down. Figures fall, and a dove and a lion-headed serpent appear in the sky.\n\nThe card belongs to Mars. The eye suggests Horus, or Shiva, whose opened eye destroys the universe. What falls is a prison as much as a home.",
    "deck": "thoth",
    "card_key": "tower"
  },
  {
    "id": "thoth-star",
    "title": "The Star",
    "real_image": null,
    "category": "Celestial",
    "lore_description": "A woman pours light from two cups, one held high and one low. A seven-pointed star shines behind her on a great globe.\n\nShe is Nuit, the Egyptian goddess of the night sky, who is central to Crowley's beliefs. The spirals flowing from her cups suggest space itself in motion.",
    "deck": "thoth",
    "card_key": "star"
  },
  {
    "id": "thoth-moon",
    "title": "The Moon",
    "real_image": null,
    "category": "Celestial",
    "lore_description": "Two jackal-headed guardians stand before dark towers with jackals at their feet. Below, a scarab beetle carries the sun through the night.\n\nThe card belongs to Pisces. In Egyptian myth the scarab brings the sun back each morning, so even this most uneasy card holds a promise of dawn.",
    "deck": "thoth",
    "card_key": "moon"
  },
  {
    "id": "thoth-sun",
    "title": "The Sun",
    "real_image": null,
    "category": "Celestial",
    "lore_description": "Two winged children dance before a green hill under a blazing sun. The signs of the zodiac circle the edge of the card.\n\nThe wall around the hilltop recalls the older Marseille image of twins by a wall. For Crowley the dancing children stood for freedom in a new age.",
    "deck": "thoth",
    "card_key": "sun"
  },
  {
    "id": "thoth-judgement",
    "title": "The Aeon",
    "real_image": null,
    "category": "Journey",
    "lore_description": "The arched blue body of the goddess Nuit surrounds a seated god and a transparent child with a finger to his lips. No one rises from a grave.\n\nThis card replaces the Last Judgement entirely. Its design draws on an ancient Egyptian tablet Crowley saw in Cairo in 1904, which he believed announced the Aeon of Horus.",
    "deck": "thoth",
    "card_key": "judgement"
  },
  {
    "id": "thoth-world",
    "title": "The Universe",
    "real_image": null,
    "category": "Journey",
    "lore_description": "A dancer moves with a great serpent inside a ring of stars. The four creatures look out from the corners.\n\nThe card belongs to Saturn and to the element of earth. As the last trump it answers the first: the Fool's empty air has become a complete universe, ready to begin again.",
    "deck": "thoth",
    "card_key": "world"
  },
  ...BLASPHEMY_CARDS.map(
    (card): LoreEntry => ({
      id: `blasphemy-${card.key}`,
      title: card.copy.name,
      real_image: card.image,
      category: card.category,
      lore_description: `${card.pathway}\n\n${card.lore}`,
      deck: "blasphemy",
      card_key: card.key,
    })
  ),
] as LoreEntry[];

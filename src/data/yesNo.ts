export type YesNoLean = "Yes" | "No" | "It depends";

export type YesNoMethod = "meaning" | "orientation";

export interface CardYesNoEntry {
  upright: {
    lean: YesNoLean;
    reason: string;
  };
  reversed: {
    lean: YesNoLean;
    reason: string;
  };
}

export const YES_NO_SAMPLE_QUESTIONS: string[] = [
  "Should I say yes to this opportunity?",
  "Is it time to let this situation go?",
  "Will taking action now help me move forward?",
  "Should I wait before making this decision?",
];

export const MAJOR_ARCANA_YES_NO: Record<string, CardYesNoEntry> = {
  fool: {
    upright: {
      lean: "Yes",
      reason: "The Fool welcomes a fresh start and a leap taken with open eyes.",
    },
    reversed: {
      lean: "No",
      reason: "Reversed, The Fool cautions against rushing in before you have your footing.",
    },
  },
  magician: {
    upright: {
      lean: "Yes",
      reason: "The Magician points to real skill, focus, and the tools already in your hands.",
    },
    reversed: {
      lean: "No",
      reason: "Reversed, energy is scattered or intentions feel unclear—pause before committing.",
    },
  },
  priestess: {
    upright: {
      lean: "It depends",
      reason: "Not everything is visible yet; listen closely and let more truth surface first.",
    },
    reversed: {
      lean: "No",
      reason: "Ignoring your gut or overlooking quiet facts makes this a poor moment to say yes.",
    },
  },
  empress: {
    upright: {
      lean: "Yes",
      reason: "Growth, warmth, and steady abundance strongly favor moving forward.",
    },
    reversed: {
      lean: "It depends",
      reason: "Care and boundaries need rebalancing before the situation can thrive.",
    },
  },
  emperor: {
    upright: {
      lean: "Yes",
      reason: "Structure, clear plans, and steady leadership support a decisive yes.",
    },
    reversed: {
      lean: "No",
      reason: "Rigidity or shaky control stands in the way—revisit the foundation first.",
    },
  },
  hierophant: {
    upright: {
      lean: "It depends",
      reason: "A tried-and-true path works here, provided the rules actually fit what you value.",
    },
    reversed: {
      lean: "No",
      reason: "Doing things purely because you are expected to is unlikely to serve you.",
    },
  },
  lovers: {
    upright: {
      lean: "Yes",
      reason: "Alignment of heart, values, and choice points cleanly toward yes.",
    },
    reversed: {
      lean: "No",
      reason: "Mixed priorities or disharmony suggest stepping back before choosing.",
    },
  },
  chariot: {
    upright: {
      lean: "Yes",
      reason: "Momentum and disciplined willpower carry you forward toward success.",
    },
    reversed: {
      lean: "No",
      reason: "Pulling in opposite directions slows everything down—regroup before pushing.",
    },
  },
  strength: {
    upright: {
      lean: "Yes",
      reason: "Calm patience and quiet courage give you what you need to handle this well.",
    },
    reversed: {
      lean: "It depends",
      reason: "Self-doubt or frayed patience is clouding the answer; steady yourself first.",
    },
  },
  hermit: {
    upright: {
      lean: "It depends",
      reason: "Step back from outside noise and give yourself quiet time to verify the answer.",
    },
    reversed: {
      lean: "No",
      reason: "Withdrawing too far—or refusing honest input—keeps things stuck.",
    },
  },
  wheel: {
    upright: {
      lean: "Yes",
      reason: "The cycle is turning in your favor; stay open to timing and shifting luck.",
    },
    reversed: {
      lean: "No",
      reason: "Timing feels off right now, and forcing a turn usually creates friction.",
    },
  },
  justice: {
    upright: {
      lean: "It depends",
      reason: "The outcome follows fairness and facts—weigh both sides honestly before acting.",
    },
    reversed: {
      lean: "No",
      reason: "Something is unbalanced or unexamined; wait until the full picture is clear.",
    },
  },
  hanged: {
    upright: {
      lean: "It depends",
      reason: "A pause and a new angle will serve you far better than forcing an answer today.",
    },
    reversed: {
      lean: "No",
      reason: "Stalling out of fear or clinging to an old view is holding up progress.",
    },
  },
  death: {
    upright: {
      lean: "No",
      reason: "A chapter is closing to make room for what comes next rather than continuing as-is.",
    },
    reversed: {
      lean: "No",
      reason: "Resisting an inevitable change only prolongs uncertainty.",
    },
  },
  temperance: {
    upright: {
      lean: "Yes",
      reason: "Moderation, patience, and blending two viewpoints smoothly lead to a yes.",
    },
    reversed: {
      lean: "It depends",
      reason: "Pushing to extremes throws the balance off—slow down and adjust the pace.",
    },
  },
  devil: {
    upright: {
      lean: "No",
      reason: "Watch for attachment, pressure, or a tradeoff that costs more than it gives.",
    },
    reversed: {
      lean: "It depends",
      reason: "You are ready to loosen an unhealthy tie, though follow-through matters.",
    },
  },
  tower: {
    upright: {
      lean: "No",
      reason: "The structure here is unstable—expect disruption rather than smooth sailing.",
    },
    reversed: {
      lean: "No",
      reason: "Postponing the crack only makes it harder to rebuild cleanly later.",
    },
  },
  star: {
    upright: {
      lean: "Yes",
      reason: "Quiet hope, renewal, and clear direction point gently toward yes.",
    },
    reversed: {
      lean: "It depends",
      reason: "Discouragement is hiding what is still possible; rebuild trust gradually.",
    },
  },
  moon: {
    upright: {
      lean: "It depends",
      reason: "Shadows and guesswork still surround the question—do not rush into certainty.",
    },
    reversed: {
      lean: "It depends",
      reason: "Fog is starting to lift, so double-check the facts before deciding.",
    },
  },
  sun: {
    upright: {
      lean: "Yes",
      reason: "Clarity, warmth, and straightforward joy make this one of the clearest yes cards.",
    },
    reversed: {
      lean: "Yes",
      reason: "Even muted or slightly delayed, the core outlook remains positive.",
    },
  },
  judgement: {
    upright: {
      lean: "Yes",
      reason: "An honest reckoning confirms you are ready to answer the call and move forward.",
    },
    reversed: {
      lean: "It depends",
      reason: "Lingering doubt or second-guessing suggests clearing the air first.",
    },
  },
  world: {
    upright: {
      lean: "Yes",
      reason: "Completion, wholeness, and well-earned harmony point to a strong yes.",
    },
    reversed: {
      lean: "It depends",
      reason: "One loose end remains—wrap it up before treating this as finished.",
    },
  },
};

export interface YesNoResult {
  lean: YesNoLean;
  reason: string;
}

export function getYesNoResult(
  cardKey: string,
  reversed: boolean,
  method: YesNoMethod
): YesNoResult {
  const entry = MAJOR_ARCANA_YES_NO[cardKey];

  if (method === "orientation") {
    return {
      lean: reversed ? "No" : "Yes",
      reason: reversed
        ? `Using orientation only, a reversed pull leans No${
            entry ? ` — by traditional meaning, this card leans ${entry.reversed.lean}.` : "."
          }`
        : `Using orientation only, an upright pull leans Yes${
            entry ? ` — by traditional meaning, this card leans ${entry.upright.lean}.` : "."
          }`,
    };
  }

  if (!entry) {
    return {
      lean: "It depends",
      reason: "Read the card's imagery and notice how it lands with your question.",
    };
  }

  return reversed ? entry.reversed : entry.upright;
}

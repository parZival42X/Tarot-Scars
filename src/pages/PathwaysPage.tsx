import { useState } from "react";
import { ArrowLeft, MessageCircleHeart, RotateCcw } from "lucide-react";
import {
  PATHWAYS_GIF_SRC,
  PATHWAYS_STATIC_SRC,
} from "../components/PathwaysTransition";
import { TarotCard } from "../components/TarotCard";
import { getCardsForDeck } from "../data/cards";
import {
  computePathwayResult,
  PATHWAY_PROFILES,
  QUIZ_QUESTIONS,
  type PathwayQuizResult,
} from "../data/pathwayQuiz";
import { useLocalStorage } from "../lib/storage";

interface PathwaysPageProps {
  navigate: (to: string) => void;
}

type TabMode = "quiz" | "directory";

export function PathwaysPage({ navigate }: PathwaysPageProps) {
  const [savedResult, setSavedResult] = useLocalStorage<PathwayQuizResult | null>(
    "pathwayResult",
    null
  );
  const [tab, setTab] = useState<TabMode>("quiz");
  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [takingQuiz, setTakingQuiz] = useState<boolean>(false);
  const [bannerFailed, setBannerFailed] = useState<boolean>(false);
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const blasphemyCards = getCardsForDeck("blasphemy");

  const activeResult = !takingQuiz && savedResult ? savedResult : null;
  const matchedProfile = activeResult
    ? PATHWAY_PROFILES.find((p) => p.cardKey === activeResult.cardKey) ||
      PATHWAY_PROFILES[0]
    : null;
  const matchedCard = matchedProfile
    ? blasphemyCards.find((c) => c.key === matchedProfile.cardKey)
    : undefined;

  function startQuiz() {
    setAnswers([]);
    setStep(0);
    setTakingQuiz(true);
    setTab("quiz");
  }

  function selectOption(optionIndex: number) {
    const nextAnswers = [...answers];
    nextAnswers[step] = optionIndex;
    setAnswers(nextAnswers);

    if (step + 1 < QUIZ_QUESTIONS.length) {
      setStep(step + 1);
      return;
    }

    const result = computePathwayResult(nextAnswers);
    setSavedResult(result);
    setTakingQuiz(false);
  }

  const currentQuestion = QUIZ_QUESTIONS[step];
  const progressPct = ((step + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <header className="panel animate-rise relative overflow-hidden p-6 sm:p-8">
        {!bannerFailed ? (
          <img
            src={prefersReducedMotion ? PATHWAYS_STATIC_SRC : PATHWAYS_GIF_SRC}
            alt="Cosmic hall above the gray fog"
            referrerPolicy="no-referrer"
            onError={() => setBannerFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
          />
        ) : null}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[hsl(258_34%_6%/0.94)] via-[hsl(258_30%_8%/0.78)] to-[hsl(258_34%_6%/0.55)]"
        />
        <div className="relative space-y-3">
          <p className="eyebrow">Lord of the Mysteries</p>
          <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
            Pathway &amp; Sequence Quiz
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-foreground/85">
            Answer eight questions inspired by the acting method to discover which of the 22 Pathways and Sequence tiers fits your temperament.
          </p>

          <div
            role="group"
            aria-label="Pathways view"
            className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-[hsl(258_30%_7%/0.72)] p-1 backdrop-blur-sm"
          >
            <button
              type="button"
              aria-pressed={tab === "quiz"}
              onClick={() => setTab("quiz")}
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
                tab === "quiz"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Sequence quiz
            </button>
            <button
              type="button"
              aria-pressed={tab === "directory"}
              onClick={() => setTab("directory")}
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
                tab === "directory"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All 22 pathways
            </button>
          </div>
        </div>
      </header>

      {tab === "quiz" ? (
        activeResult && matchedProfile ? (
          <section className="panel animate-rise grid items-center gap-8 border-[#b88b4a]/45 p-6 sm:p-8 md:grid-cols-[auto_1fr]">
            <div className="flex justify-center">
              <TarotCard
                card={matchedCard}
                size="lg"
                className="w-48 sm:w-56"
              />
            </div>

            <div className="space-y-5">
              <div className="space-y-1.5">
                <p className="eyebrow">
                  {matchedProfile.pathway} Pathway · {matchedProfile.cardName}
                </p>
                <h2 className="font-display text-3xl leading-tight text-foreground">
                  Sequence {activeResult.sequence}: {activeResult.sequenceTitle}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {matchedProfile.traits.join(" · ")} · Peak: {matchedProfile.seq0}
                </p>
              </div>

              <div className="space-y-3 text-sm leading-relaxed">
                <p className="text-foreground">{matchedProfile.summary}</p>
                <p className="text-xs text-muted-foreground">
                  <strong className="font-medium text-primary">
                    Acting principle:
                  </strong>{" "}
                  {matchedProfile.actingPrinciple}
                </p>
              </div>

              <div className="space-y-2 border-t border-white/[0.08] pt-4">
                <p className="text-xs text-muted-foreground">
                  Pathway progression
                </p>
                <p className="text-xs leading-relaxed text-foreground/90 tabular-nums">
                  {matchedProfile.ladder
                    .map((item) =>
                      item.sequence === activeResult.sequence
                        ? `[Seq ${item.sequence}: ${item.title}]`
                        : `Seq ${item.sequence}: ${item.title}`
                    )
                    .join(" → ")}
                </p>
              </div>

              <div className="space-y-1 text-xs text-muted-foreground">
                <p>
                  Close affinities:{" "}
                  {activeResult.runnersUp
                    .map((key) => PATHWAY_PROFILES.find((p) => p.cardKey === key)?.pathway)
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <p>
                  Every Beyonder starts at Sequence 9; your quiz tier reflects how deeply your answers lean into the acting principle.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={startQuiz}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} />
                  Retake quiz
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/profile/collection/blasphemy")}
                  className="rounded-full border border-[#b88b4a]/50 px-4 py-2.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  Open Blasphemy deck
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/mentor?ask=${encodeURIComponent(
                        `Help me understand ${matchedProfile.cardName} (${matchedProfile.pathway} Pathway).`
                      )}`
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-white/[0.06]"
                >
                  <MessageCircleHeart className="h-3.5 w-3.5" strokeWidth={1.7} />
                  Ask the mentor
                </button>
              </div>
            </div>
          </section>
        ) : (
          <section className="panel space-y-6 p-6 sm:p-8">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs tabular-nums text-muted-foreground">
                <span>
                  Question {step + 1} of {QUIZ_QUESTIONS.length}
                </span>
                <span>{Math.round(progressPct)}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#c99b52] transition-transform duration-200"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <h2 className="font-display text-2xl leading-snug text-foreground">
              {currentQuestion.prompt}
            </h2>

            <div className="space-y-2.5">
              {currentQuestion.options.map((option, index) => {
                const selected = answers[step] === index;
                return (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => selectOption(index)}
                    className={`w-full rounded-2xl border p-4 text-left text-sm leading-relaxed transition-colors ${
                      selected
                        ? "border-primary/60 bg-primary/15 text-foreground"
                        : "border-white/10 bg-white/[0.03] text-foreground/90 hover:border-primary/40 hover:bg-white/[0.06]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] pt-4">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground disabled:opacity-35"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
                Previous
              </button>
              {savedResult ? (
                <button
                  type="button"
                  onClick={() => setTakingQuiz(false)}
                  className="text-xs text-primary hover:underline"
                >
                  Back to saved result
                </button>
              ) : null}
            </div>
          </section>
        )
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {PATHWAY_PROFILES.map((profile) => {
            const card = blasphemyCards.find((c) => c.key === profile.cardKey);
            const isMine = savedResult?.cardKey === profile.cardKey;
            return (
              <li
                key={profile.cardKey}
                className={`panel flex flex-col justify-between gap-4 p-5 ${
                  isMine ? "border-[#c99b52]/70" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 shrink-0">
                    <TarotCard card={card} size="full" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="text-xs text-primary">
                      {profile.cardName} · Seq 0: {profile.seq0}
                      {isMine ? " · Your match" : ""}
                    </p>
                    <h2 className="font-display text-xl leading-tight text-foreground">
                      {profile.pathway} Pathway
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      {profile.traits.join(" · ")}
                    </p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {profile.summary}
                </p>
                <p className="border-t border-white/[0.08] pt-3 text-[11px] leading-relaxed text-foreground/85 tabular-nums">
                  {profile.ladder
                    .map((s) => `Seq ${s.sequence}: ${s.title}`)
                    .join(" → ")}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

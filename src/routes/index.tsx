import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  BookOpen,
  Brain,
  Check,
  Code2,
  Compass,
  Copy,
  Cpu,
  Dumbbell,
  Laugh,
  ListTodo,
  Palette,
  Shuffle,
  Sparkles,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import {
  challengeCategories,
  getRandomChallenge,
  type CategoryFilter,
  type Challenge,
} from "@/lib/challenges";

const categoryFilters: readonly CategoryFilter[] = ["All", ...challengeCategories];

const categoryIcons: Record<CategoryFilter, LucideIcon> = {
  All: Sparkles,
  Coding: Code2,
  Technology: Cpu,
  Fitness: Dumbbell,
  Creativity: Palette,
  Productivity: ListTodo,
  General: Compass,
  Fun: Laugh,
  "Brain Teasers": Brain,
  Social: UsersRound,
  Learning: BookOpen,
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ChallengeX — Break your routine" },
      {
        name: "description",
        content: "A little randomness goes a long way. Pick a category or let ChallengeX surprise you.",
      },
      { property: "og:title", content: "ChallengeX — Break your routine" },
      {
        property: "og:description",
        content: "Pick a category or let ChallengeX surprise you with a fresh idea.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const [challenge, setChallenge] = useState<Challenge>(() =>
    getRandomChallenge("All", undefined, () => 0),
  );
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const ChallengeIcon = categoryIcons[challenge.category];

  function generateChallenge() {
    setChallenge(getRandomChallenge(selectedCategory, challenge.id));
    setCopyStatus("idle");
  }

  function surpriseMe() {
    setSelectedCategory("All");
    setChallenge(getRandomChallenge("All", challenge.id));
    setCopyStatus("idle");
  }

  async function copyChallenge() {
    try {
      await navigator.clipboard.writeText(challenge.text);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="ambient-orb ambient-orb-violet" />
        <div className="ambient-orb ambient-orb-blue" />
        <div className="ambient-grid" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 pb-10 pt-7 sm:px-8 sm:pt-9 lg:px-12">
        <header className="flex items-center justify-between">
          <a className="wordmark text-xl font-bold tracking-tight sm:text-2xl" href="#top" aria-label="ChallengeX home">
            Challenge<span className="text-brand-cyan">X</span>
            <span className="ml-2 align-middle text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">
              AK
            </span>
          </a>
          <div className="hidden items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3.5 py-2 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-md sm:flex">
            <span className="status-dot" />
            110 little ways to switch it up
          </div>
        </header>

        <section id="top" className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center pt-14 text-center sm:pt-20 lg:pt-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-violet/25 bg-brand-violet/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-cyan sm:text-xs">
            <Sparkles aria-hidden="true" size={14} />
            Your next plot twist
          </div>

          <h1 className="text-5xl font-bold tracking-[-0.065em] sm:text-7xl lg:text-[88px]" aria-label="ChallengeX">
            Challenge<span className="gradient-ink">X</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-5 sm:text-xl">
            Break your routine. Try something random!
          </p>
          <p className="mt-5 max-w-lg text-sm leading-6 text-muted-foreground/80 sm:mt-6 sm:text-base">
            A small nudge can turn an ordinary day into a story. Pick a lane, or let curiosity take the wheel.
          </p>

          <div className="mt-9 flex items-center gap-3 text-xs font-medium text-muted-foreground sm:mt-11">
            <span className="h-px w-8 bg-linear-to-r from-transparent to-border sm:w-12" />
            <span>CHOOSE YOUR VIBE</span>
            <span className="h-px w-8 bg-linear-to-l from-transparent to-border sm:w-12" />
          </div>

          <div className="mt-4 grid w-full grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:justify-center sm:gap-2.5" role="group" aria-label="Challenge categories">
            {categoryFilters.map((category) => {
              const Icon = categoryIcons[category];
              const isSelected = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`category-chip inline-flex min-h-10 items-center justify-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-200 sm:min-h-11 sm:px-4 sm:text-sm ${
                    isSelected
                      ? "category-chip-selected border-brand-violet/45 bg-brand-violet/15 text-foreground shadow-[0_0_24px_-12px_var(--brand-violet)]"
                      : "border-border/70 bg-card/45 text-muted-foreground hover:border-brand-blue/45 hover:bg-card/80 hover:text-foreground"
                  }`}
                >
                  <Icon aria-hidden="true" size={15} className={isSelected ? "text-brand-cyan" : "text-muted-foreground"} />
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-10 flex w-full max-w-3xl items-center justify-between gap-3 px-1 text-[10px] font-semibold uppercase tracking-[0.19em] text-muted-foreground sm:mt-12 sm:px-2 sm:text-xs">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan shadow-[0_0_10px_var(--brand-cyan)]" />
              Your next little adventure
            </span>
            <span className="hidden sm:inline">No pressure. Just play.</span>
          </div>

          <article key={challenge.id} className="challenge-card mt-4 w-full max-w-3xl text-left">
            <div className="challenge-card-inner relative flex min-h-[300px] flex-col overflow-hidden rounded-[1.65rem] border border-border/80 px-6 py-6 shadow-2xl shadow-brand-blue/10 sm:min-h-[330px] sm:rounded-[2rem] sm:px-10 sm:py-9 lg:px-12 lg:py-10">
              <div aria-hidden="true" className="card-orbit card-orbit-one" />
              <div aria-hidden="true" className="card-orbit card-orbit-two" />

              <div className="relative flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/45 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm">
                  <ChallengeIcon aria-hidden="true" size={14} className="text-brand-cyan" />
                  {challenge.category}
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.19em] text-muted-foreground/70 sm:text-[11px]">
                  A fresh idea
                </span>
              </div>

              <div className="relative flex flex-1 flex-col justify-center py-9 sm:py-10">
                <span className="mb-4 text-4xl font-serif leading-none text-brand-violet/70 sm:text-5xl" aria-hidden="true">“</span>
                <p key={challenge.id} aria-live="polite" className="challenge-copy max-w-2xl text-[1.45rem] font-semibold leading-[1.35] tracking-[-0.035em] text-foreground sm:text-3xl sm:leading-[1.35] lg:text-[2.1rem]">
                  {challenge.text}
                </p>
              </div>

              <div className="relative flex items-center justify-between gap-3 border-t border-border/60 pt-4 sm:pt-5">
                <p className="text-xs text-muted-foreground sm:text-sm">
                  Keep it light. Make it yours.
                </p>
                <button
                  type="button"
                  onClick={copyChallenge}
                  aria-label={copyStatus === "copied" ? "Challenge copied" : "Copy challenge"}
                  className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-border/70 bg-background/45 px-3.5 text-xs font-medium text-muted-foreground transition-colors hover:border-brand-cyan/40 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {copyStatus === "copied" ? <Check aria-hidden="true" size={15} className="text-brand-cyan" /> : <Copy aria-hidden="true" size={15} />}
                  {copyStatus === "copied" ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          </article>

          <div className="mt-5 min-h-5 text-xs text-muted-foreground" role="status" aria-live="polite">
            {copyStatus === "copied" && "Copied to your clipboard."}
            {copyStatus === "error" && "Clipboard unavailable. You can still select and copy the challenge."}
          </div>

          <div className="mt-2 flex w-full max-w-3xl flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={generateChallenge}
              className="generate-button group inline-flex min-h-14 flex-1 items-center justify-center gap-2.5 rounded-2xl px-6 text-sm font-bold text-background transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:flex-none sm:min-w-64 sm:text-base"
            >
              <Sparkles aria-hidden="true" size={18} className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
              Generate Challenge
            </button>
            <button
              type="button"
              onClick={surpriseMe}
              className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl border border-border/80 bg-card/55 px-6 text-sm font-semibold text-foreground backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/55 hover:bg-card/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:min-w-48 sm:text-base"
            >
              <Shuffle aria-hidden="true" size={17} className="text-brand-cyan" />
              Surprise me
            </button>
          </div>

          <p className="mt-4 text-xs text-muted-foreground/75">
            {selectedCategory === "All" ? "Generating from every category" : `Generating from ${selectedCategory}`}
          </p>
        </section>

        <footer className="mt-14 flex flex-col items-center justify-between gap-2 border-t border-border/40 pt-5 text-center text-xs text-muted-foreground/70 sm:mt-16 sm:flex-row sm:text-left">
          <span>ChallengeX <span aria-hidden="true">·</span> A little more wonder, one idea at a time.</span>
          <span>110 ideas. Zero pressure.</span>
        </footer>
      </div>
    </main>
  );
}

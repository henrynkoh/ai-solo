"use client";

import { useCallback, useEffect, useState } from "react";
import { getCurriculumByCategory } from "@/data/curriculum";
import { howToSummary } from "@/data/how-to-summary";
import type { CurriculumRow } from "@/data/curriculum";

const GITHUB_REPO_URL =
  process.env.NEXT_PUBLIC_GITHUB_REPO_URL || "https://github.com/henrynkoh/ai-solo";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s*[\/&]\s*/g, " ")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

function CurriculumTable({
  category,
  rows,
  id,
}: {
  category: string;
  rows: CurriculumRow[];
  id: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 mb-16">
      <h2 className="mb-4 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 border-b-2 border-emerald-500/50 pb-2 inline-block">
        {category}
      </h2>
      <div className="overflow-x-auto rounded-xl border border-zinc-200/80 dark:border-zinc-700/80 shadow-lg shadow-zinc-200/50 dark:shadow-zinc-900/50 bg-white dark:bg-zinc-900/50">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-700 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40">
              <th className="px-4 py-3 font-semibold text-zinc-700 dark:text-zinc-300 w-14">Step</th>
              <th className="px-4 py-3 font-semibold text-zinc-700 dark:text-zinc-300">Key concept</th>
              <th className="px-4 py-3 font-semibold text-zinc-700 dark:text-zinc-300 w-28">Source</th>
              <th className="px-4 py-3 font-semibold text-zinc-700 dark:text-zinc-300">Instruction</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.id}
                className="border-b border-zinc-100 dark:border-zinc-700/80 last:border-0 hover:bg-emerald-50/50 dark:hover:bg-zinc-800/50 transition-colors"
              >
                <td className="px-4 py-3 text-zinc-500 dark:text-zinc-400 tabular-nums font-medium">
                  {row.stepOrder}
                </td>
                <td className="px-4 py-3 font-medium text-zinc-800 dark:text-zinc-200">
                  {row.concept}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={
                      row.source === "Transcript"
                        ? "px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300"
                        : "px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300"
                    }
                  >
                    {row.source}
                  </span>
                </td>
                <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {row.instruction}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const navSections = [
  { id: "hero", label: "Home" },
  { id: "mindset-purpose", label: "Mindset & Purpose" },
  { id: "cs-programming-in-the-ai-era", label: "CS / Programming in the AI Era" },
  { id: "pure-vs-applied-cs-as-bridge", label: "Pure vs Applied & CS as Bridge" },
  { id: "no-code-vibe-coding", label: "No-Code & Vibe Coding" },
  { id: "security-responsibility-quality", label: "Security & Responsibility" },
  { id: "career-learning-path", label: "Career & Learning Path" },
  { id: "solo-revenue-development", label: "Solo Revenue Development" },
  { id: "how-to-summary", label: "How-to Summary" },
];

const categoryToId: Record<string, string> = {
  "Mindset & Purpose": "mindset-purpose",
  "CS / Programming in the AI Era": "cs-programming-in-the-ai-era",
  "Pure vs Applied & CS as Bridge": "pure-vs-applied-cs-as-bridge",
  "No-Code & Vibe Coding": "no-code-vibe-coding",
  "Security, Responsibility & Quality": "security-responsibility-quality",
  "Career & Learning Path": "career-learning-path",
  "Solo Revenue Development": "solo-revenue-development",
};

export default function Home() {
  const byCategory = getCurriculumByCategory();
  const categories = Object.keys(byCategory);
  const [activeId, setActiveId] = useState<string>("hero");

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActiveId(e.target.id);
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );
    navSections.forEach(({ id: sectionId }) => {
      const el = document.getElementById(sectionId);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 dark:from-zinc-950 dark:via-zinc-900 dark:to-emerald-950/20 text-zinc-900 dark:text-zinc-100">
      {/* Left sidebar - scrollable nav */}
      <aside
        className="fixed left-0 top-0 z-40 h-screen w-56 flex-shrink-0 border-r border-zinc-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/90 backdrop-blur-md overflow-y-auto"
        aria-label="Section navigation"
      >
        <div className="sticky top-0 px-3 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/95 backdrop-blur-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Curriculum
          </span>
        </div>
        <nav className="p-3 space-y-0.5">
          {navSections.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-all ${
                activeId === id
                  ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30"
                  : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="pl-56 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-10 sm:px-8 lg:px-10">
          {/* Hero */}
          <header
            id="hero"
            className="scroll-mt-24 mb-20 text-center sm:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-900/40 px-4 py-1.5 text-sm font-medium text-emerald-800 dark:text-emerald-300 mb-6">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              For solo founders & indie hackers
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-6xl bg-gradient-to-r from-zinc-900 via-emerald-800 to-zinc-900 dark:from-zinc-50 dark:via-emerald-200 dark:to-zinc-50 bg-clip-text text-transparent">
              Solo Entrepreneur Development Curriculum
            </h1>
            <p className="mt-5 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              Key ideas from an interview (video transcript) and research, organized as a
              step-by-step curriculum. Follow by category for clear, non-redundant instructions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => scrollTo("mindset-purpose")}
                className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-600 transition-colors"
              >
                Start with Mindset
              </button>
              <button
                onClick={() => scrollTo("how-to-summary")}
                className="rounded-xl border-2 border-zinc-300 dark:border-zinc-600 px-5 py-2.5 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                Jump to How-to Summary
              </button>
            </div>
          </header>

          {/* Curriculum sections */}
          <div className="space-y-4">
            {categories.map((category) => (
              <CurriculumTable
                key={category}
                id={categoryToId[category] ?? slugify(category)}
                category={category}
                rows={byCategory[category]}
              />
            ))}
          </div>

          {/* How-to summary */}
          <section
            id="how-to-summary"
            className="scroll-mt-24 mt-20 mb-16 rounded-2xl border border-zinc-200/80 dark:border-zinc-700/80 bg-white dark:bg-zinc-900/50 shadow-xl shadow-zinc-200/50 dark:shadow-zinc-900/50 p-8"
          >
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 border-b-2 border-amber-500/50 pb-2 inline-block mb-2">
              How-to summary (from video transcript)
            </h2>
            <p className="mb-8 text-zinc-600 dark:text-zinc-400">
              Actionable steps: how to approach programming, no-code, responsibility, and learning
              as a solo entrepreneur.
            </p>
            <ol className="space-y-6">
              {howToSummary.map((step) => (
                <li key={step.order} className="flex gap-4 group">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-sm font-bold text-white shadow-lg shadow-amber-500/30 group-hover:scale-105 transition-transform">
                    {step.order}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-zinc-800 dark:text-zinc-200">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {step.action}
                    </p>
                    {step.note && (
                      <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-500 italic">
                        {step.note}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <footer className="pt-8 pb-24 text-center text-sm text-zinc-500 dark:text-zinc-500">
            Curriculum built from transcript + research. Follow categories in order for
            step-by-step instructions.
          </footer>
        </div>
      </main>

      {/* Bottom-right GitHub link */}
      <a
        href={GITHUB_REPO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-4 py-3 shadow-xl shadow-zinc-900/30 dark:shadow-zinc-100/20 hover:scale-105 active:scale-100 transition-transform font-semibold text-sm"
        aria-label="Open repository on GitHub"
      >
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
          <path
            fillRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            clipRule="evenodd"
          />
        </svg>
        GitHub
      </a>
    </div>
  );
}

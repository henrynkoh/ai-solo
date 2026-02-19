/**
 * Curriculum for startup solo entrepreneurs.
 * Key ideas from the video transcript + research, de-duplicated and ordered by category.
 */

export type Source = "Transcript" | "Research";

export interface CurriculumRow {
  id: string;
  category: string;
  concept: string;
  source: Source;
  stepOrder: number;
  instruction: string;
}

export const CURRICULUM_CATEGORIES = [
  "Mindset & Purpose",
  "CS / Programming in the AI Era",
  "Pure vs Applied & CS as Bridge",
  "No-Code & Vibe Coding",
  "Security, Responsibility & Quality",
  "Career & Learning Path",
  "Solo Revenue Development",
] as const;

export const curriculum: CurriculumRow[] = [
  // --- Mindset & Purpose ---
  {
    id: "m1",
    category: "Mindset & Purpose",
    concept: "Programming as a tool for outcomes",
    source: "Transcript",
    stepOrder: 1,
    instruction:
      "Treat programming as a means to create what you want, not as an end. Your ideas can then expand without artificial limits.",
  },
  {
    id: "m2",
    category: "Mindset & Purpose",
    concept: "Desire to create drives value",
    source: "Transcript",
    stepOrder: 2,
    instruction:
      "Prioritize the desire to build something over the 'programmer’s fate.' Coding is a tool; the drive to create is what matters.",
  },
  {
    id: "m3",
    category: "Mindset & Purpose",
    concept: "Shift from pair programmer to AI CEO",
    source: "Research",
    stepOrder: 3,
    instruction:
      "Orchestrate AI agents as a team: manage big picture, logic, and direction rather than writing every line yourself.",
  },

  // --- CS / Programming in the AI Era ---
  {
    id: "cs1",
    category: "CS / Programming in the AI Era",
    concept: "Coding changed my life; still valid with agents",
    source: "Transcript",
    stepOrder: 1,
    instruction:
      "Learning to code remains life-changing. In a coding-agent era, that foundation still pays off for speed and accuracy.",
  },
  {
    id: "cs2",
    category: "CS / Programming in the AI Era",
    concept: "Dev knowledge → better prompts and quality",
    source: "Transcript",
    stepOrder: 2,
    instruction:
      "With dev knowledge you can direct agents quickly, accurately, and with fewer errors. Prompt quality differs sharply with vs without it.",
  },
  {
    id: "cs3",
    category: "CS / Programming in the AI Era",
    concept: "Computational thinking is essential",
    source: "Research",
    stepOrder: 3,
    instruction:
      "Focus on problem decomposition, systematic thinking, and breaking problems into smaller pieces. This is how you use tools like Copilot well.",
  },
  {
    id: "cs4",
    category: "CS / Programming in the AI Era",
    concept: "Human judgment and oversight required",
    source: "Research",
    stepOrder: 4,
    instruction:
      "AI generates code; humans must review, debug, and improve it. Someone has to own system design and complex problem-solving.",
  },
  {
    id: "cs5",
    category: "CS / Programming in the AI Era",
    concept: "Code sense over syntax",
    source: "Research",
    stepOrder: 5,
    instruction:
      "Build conceptual understanding of design, processes, and system relationships. 'Code sense' lets you work with AI instead of being replaced by it.",
  },

  // --- Pure vs Applied & CS as Bridge ---
  {
    id: "pv1",
    category: "Pure vs Applied & CS as Bridge",
    concept: "Pure disciplines widen and deepen worldview",
    source: "Transcript",
    stepOrder: 1,
    instruction:
      "If you could choose again: consider pure disciplines (math, physics, biology, philosophy, sociology, psychology) for a broader, deeper frame.",
  },
  {
    id: "pv2",
    category: "Pure vs Applied & CS as Bridge",
    concept: "Applied knowledge can be learned later",
    source: "Transcript",
    stepOrder: 2,
    instruction:
      "Applied domains (e.g. business, trade) can often be learned later. Pure disciplines are harder to pick up outside formal education.",
  },
  {
    id: "pv3",
    category: "Pure vs Applied & CS as Bridge",
    concept: "CS bridges pure and applied",
    source: "Transcript",
    stepOrder: 3,
    instruction:
      "Computer science is one of the few fields that touches both pure (theory, algorithms, math) and applied (engineering, products).",
  },
  {
    id: "pv4",
    category: "Pure vs Applied & CS as Bridge",
    concept: "Computing for discovery, as science, and for building",
    source: "Research",
    stepOrder: 4,
    instruction:
      "Use CS in three ways: discovery (e.g. AlphaFold), as a science (theory/experiments), and for building (engineering). Don’t reduce it to only engineering.",
  },

  // --- No-Code & Vibe Coding ---
  {
    id: "nc1",
    category: "No-Code & Vibe Coding",
    concept: "No-code/vibe tools are not inherently bad",
    source: "Transcript",
    stepOrder: 1,
    instruction:
      "The technology itself isn’t bad. Use depends on the user. Prefer 'use it properly' over 'don’t use it.'",
  },
  {
    id: "nc2",
    category: "No-Code & Vibe Coding",
    concept: "Big picture and directing matter most",
    source: "Transcript",
    stepOrder: 2,
    instruction:
      "What matters is seeing the big picture, designing logic, and directing/orchestrating. Non-devs using no-code may struggle with this.",
  },
  {
    id: "nc3",
    category: "No-Code & Vibe Coding",
    concept: "Use no-code with a dev-knowledge base",
    source: "Transcript",
    stepOrder: 3,
    instruction:
      "If you use no-code for a serious or long-term path, build a dev-knowledge base first. Quality of output differs with vs without it.",
  },
  {
    id: "nc4",
    category: "No-Code & Vibe Coding",
    concept: "PRD and validation before building",
    source: "Research",
    stepOrder: 4,
    instruction:
      "Create a clear Product Requirements Document and validate demand before building. Vague prompts and unvalidated ideas lead to waste.",
  },

  // --- Security, Responsibility & Quality ---
  {
    id: "sq1",
    category: "Security, Responsibility & Quality",
    concept: "User of no-code is responsible",
    source: "Transcript",
    stepOrder: 1,
    instruction:
      "When something goes wrong (e.g. security, data), the person who built or deployed with no-code is responsible—like Tesla autopilot liability.",
  },
  {
    id: "sq2",
    category: "Security, Responsibility & Quality",
    concept: "Security and maintenance concerns",
    source: "Transcript",
    stepOrder: 2,
    instruction:
      "Ask: Is HTTPS correct? Who maintains this? At scale, security failures can have serious legal and reputational consequences.",
  },
  {
    id: "sq3",
    category: "Security, Responsibility & Quality",
    concept: "AI-generated code has security gaps",
    source: "Research",
    stepOrder: 3,
    instruction:
      "Review AI-generated code for security. Studies show a significant share of AI snippets can introduce exploitable bugs; human review remains essential.",
  },
  {
    id: "sq4",
    category: "Security, Responsibility & Quality",
    concept: "Scams and bad actors get weeded out",
    source: "Transcript",
    stepOrder: 4,
    instruction:
      "Scam sites and poor data handling will be weeded out over time. The transition period can still create victims; know your own responsibility.",
  },

  // --- Career & Learning Path ---
  {
    id: "cl1",
    category: "Career & Learning Path",
    concept: "Learn for lifelong career, not only immediate revenue",
    source: "Transcript",
    stepOrder: 1,
    instruction:
      "If you want programming as a lifelong career or craft, invest in real dev knowledge. Don’t optimize only for quick monetization.",
  },
  {
    id: "cl2",
    category: "Career & Learning Path",
    concept: "Learn pure disciplines when young if possible",
    source: "Transcript",
    stepOrder: 2,
    instruction:
      "Pure disciplines are easier to learn in formal education. Applied skills can be picked up later; plan learning with that in mind.",
  },
  {
    id: "cl3",
    category: "Career & Learning Path",
    concept: "CS is still a recommended major for builders",
    source: "Transcript",
    stepOrder: 3,
    instruction:
      "For those interested in their own service or business, CS/development is still a strong choice—'at least not harmful' and often very helpful.",
  },

  // --- Solo Revenue Development ---
  {
    id: "sr1",
    category: "Solo Revenue Development",
    concept: "Quality × distribution × pricing",
    source: "Research",
    stepOrder: 1,
    instruction:
      "Balance quality, distribution, and pricing. Many solo devs over-index on building; allocate time to marketing and positioning.",
  },
  {
    id: "sr2",
    category: "Solo Revenue Development",
    concept: "Choose product type by time-to-revenue",
    source: "Research",
    stepOrder: 2,
    instruction:
      "Prioritize Micro SaaS, developer tools, content tools, or templates (1–3 months to first revenue). Avoid ad-supported free tools for quick solo revenue.",
  },
  {
    id: "sr3",
    category: "Solo Revenue Development",
    concept: "Validate before building",
    source: "Research",
    stepOrder: 3,
    instruction:
      "Validate with data (e.g. Exploding Topics, Reddit, Facebook). Build improved versions of things that already make money or have visible demand.",
  },
  {
    id: "sr4",
    category: "Solo Revenue Development",
    concept: "Ship in 2–4 weeks",
    source: "Research",
    stepOrder: 4,
    instruction:
      "Aim to ship in 2–4 weeks. Use a 90-day validation approach: e.g. convert ~10 beta users to paying and measure fit.",
  },
  {
    id: "sr5",
    category: "Solo Revenue Development",
    concept: "Monetization: subscriptions over ads",
    source: "Research",
    stepOrder: 5,
    instruction:
      "Prefer subscriptions, IAP, or free trial over ads for solo products. Free trials often convert better than freemium for early revenue.",
  },
  {
    id: "sr6",
    category: "Solo Revenue Development",
    concept: "Marketing from day one",
    source: "Research",
    stepOrder: 6,
    instruction:
      "Start marketing from day one. Allocate a significant share of early effort to distribution (e.g. 60% early on), not only coding.",
  },
];

export function getCurriculumByCategory(): Record<string, CurriculumRow[]> {
  const byCategory: Record<string, CurriculumRow[]> = {};
  for (const row of curriculum) {
    if (!byCategory[row.category]) byCategory[row.category] = [];
    byCategory[row.category].push(row);
  }
  for (const cat of Object.keys(byCategory)) {
    byCategory[cat].sort((a, b) => a.stepOrder - b.stepOrder);
  }
  return byCategory;
}

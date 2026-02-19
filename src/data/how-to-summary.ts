/**
 * "How to do" summary derived from the video transcript.
 * Actionable steps for startup solo entrepreneurs.
 */

export interface HowToStep {
  order: number;
  title: string;
  action: string;
  note?: string;
}

export const howToSummary: HowToStep[] = [
  {
    order: 1,
    title: "Treat programming as a tool",
    action:
      "Focus on the outcome you want (your product or service), not on coding for its own sake. Let ideas expand without artificial limits.",
    note: "Transcript: 'Programming means being able to create what you want; then ideas can expand without limit.'",
  },
  {
    order: 2,
    title: "Invest in development knowledge",
    action:
      "Learn fundamentals even in the coding-agent era. Your ability to direct agents (prompts, architecture, debugging) will be faster and higher quality.",
    note: "Transcript: Dev knowledge lets you 'direct [agents] quickly, accurately, and with fewer errors.'",
  },
  {
    order: 3,
    title: "Own the big picture and direction",
    action:
      "Whether you code or use no-code: you are responsible for logic, orchestration, and directing. Don’t delegate 'what to build' entirely to tools.",
    note: "Transcript: 'What matters is seeing the big picture, designing logic, and directing.'",
  },
  {
    order: 4,
    title: "If using no-code, still learn dev basics",
    action:
      "Use no-code with a dev-knowledge base. You’ll produce better services and avoid security/maintenance pitfalls that non-technical users often hit.",
    note: "Transcript: 'Use no-code with a dev-knowledge base… Quality differs with vs without it.'",
  },
  {
    order: 5,
    title: "Take responsibility for security and compliance",
    action:
      "Ensure HTTPS, data handling, and maintenance are correct. At scale, failures can mean legal or reputational risk; the builder is responsible.",
    note: "Transcript: 'Who maintains this? Is HTTPS correct? … Could end up in serious trouble.'",
  },
  {
    order: 6,
    title: "Plan for a lifelong career, not only quick revenue",
    action:
      "If you want development as a long-term craft or job, learn properly. Prioritize sustainable skills over one-off monetization hacks.",
    note: "Transcript: 'For a lifelong career or craft, invest in real dev knowledge.'",
  },
  {
    order: 7,
    title: "Consider pure disciplines if you have the chance",
    action:
      "If choosing education path: pure disciplines (math, physics, philosophy, etc.) broaden and deepen your frame; applied skills can be learned later.",
    note: "Transcript: CS is one of the few fields that bridges pure and applied.",
  },
  {
    order: 8,
    title: "Use starter guides and courses deliberately",
    action:
      "Use code-free or low-code starter guides (e.g. revenue development starter) to learn the steps. Combine with hands-on practice and real projects.",
    note: "Transcript: Inflearn course '코딩 없는 수익형 개발 스타터 가이드' and Oz Coding School special lecture.",
  },
];

# Solo Entrepreneur Development Curriculum

A Next.js app that presents a **curriculum for startup solo entrepreneurs**: key ideas from an interview (video transcript) on programming in the AI era, no-code tools, and revenue development, combined with research and organized by category with step-by-step instructions.

## What’s inside

- **Curriculum tables** – Concepts by category (Mindset, CS in AI era, No-Code, Security, Career, Solo Revenue, etc.) with Step | Concept | Source | Instruction.
- **How-to summary** – Actionable steps from the transcript (treat coding as a tool, invest in dev knowledge, own the big picture, etc.).
- **Sources** – Each row tagged as **Transcript** (interview) or **Research** (external findings).

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

See **[QUICKSTART.md](./QUICKSTART.md)** for minimal steps.  
See **[MANUAL.md](./MANUAL.md)** for how to use the app and curriculum.  
See **[TUTORIAL.md](./TUTORIAL.md)** for a learning tutorial.

## Scripts

| Command       | Description                |
|---------------|----------------------------|
| `npm run dev` | Start dev server (port 3000) |
| `npm run build` | Production build          |
| `npm run start` | Start production server   |
| `npm run lint`  | Run ESLint                |

## Project structure

```
src/
  app/          # Next.js App Router (page, layout, globals)
  data/         # curriculum.ts, how-to-summary.ts
docs/
  ads/          # Ad copy: Facebook, Instagram, Threads, Blogger, Naver, Tistory, WordPress, Newsletter, Email
```

Root: **README.md**, **MANUAL.md**, **TUTORIAL.md**, **QUICKSTART.md**

## Tech

- **Next.js 16** (App Router)
- **React 19**, **TypeScript**, **Tailwind CSS**

## License

Private / use as needed.

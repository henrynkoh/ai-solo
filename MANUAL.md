# Manual — Solo Entrepreneur Development Curriculum

This manual explains how to use the app and how to follow the curriculum.

---

## 1. Purpose of the app

The app shows a **curriculum** built from:

- **Transcript** – Key ideas from an interview (Korean) about programming as a tool, CS in the AI era, no-code/vibe coding, responsibility, and learning paths.
- **Research** – Findings on computational thinking, AI-generated code security, solo revenue development, and related topics.

Everything is grouped **by category** and **by step** so startup solo entrepreneurs can follow a clear path without redundancy.

---

## 2. How to run the app

- **Development:** `npm run dev` → open http://localhost:3000  
- **Production:** `npm run build` then `npm run start`  
- **Lint:** `npm run lint`

See **QUICKSTART.md** for minimal steps.

---

## 3. Using the curriculum page

### 3.1 Header

- **Title:** “Solo Entrepreneur Development Curriculum”
- **Description:** Explains that content comes from transcript + research and is ordered for step-by-step follow-up.

### 3.2 Curriculum tables

Each **category** has its own table:

| Column      | Meaning |
|------------|--------|
| **Step**   | Order within that category (1, 2, 3, …). Follow in this order. |
| **Key concept** | Short name of the idea. |
| **Source** | **Transcript** = from the interview. **Research** = from external research. |
| **Instruction** | What to do or think; the actionable or conceptual guidance. |

**Categories (in order):**

1. Mindset & Purpose  
2. CS / Programming in the AI Era  
3. Pure vs Applied & CS as Bridge  
4. No-Code & Vibe Coding  
5. Security, Responsibility & Quality  
6. Career & Learning Path  
7. Solo Revenue Development  

### 3.3 How-to summary

At the bottom of the page:

- **Title:** “How-to summary (from video transcript)”
- **Content:** Numbered steps (1–8) with:
  - **Title** – What this step is about  
  - **Action** – What to do  
  - **Note** – Short quote or context from the transcript  

Use this as a **checklist** after working through the tables.

---

## 4. How to follow the curriculum

1. **Start at the first category** (Mindset & Purpose) and go through each row in step order.  
2. **Read the Instruction** column and apply it (e.g. “Treat programming as a tool”, “Own the big picture”).  
3. **Move to the next category** until you’ve covered all seven.  
4. **Finish with the How-to summary** and tick off each step in your own workflow (learning, building, or marketing).

You can use the curriculum as:

- A **one-time read** for orientation.  
- A **reference** when making decisions (e.g. no-code vs code, learning path).  
- A **teaching outline** if you run workshops or courses for solo entrepreneurs.

---

## 5. Editing the content

- **Curriculum rows:** Edit `src/data/curriculum.ts` (add/change/remove entries in the `curriculum` array; keep `category` and `stepOrder` consistent).  
- **How-to steps:** Edit `src/data/how-to-summary.ts` (add/change/remove items in `howToSummary`).  
- **UI text:** Edit `src/app/page.tsx` (titles, descriptions, footer).

After editing, save; in dev mode the page will hot-reload.

---

## 6. Troubleshooting

| Issue | What to do |
|-------|------------|
| Page blank or error | Run `npm run build` and check the terminal for TypeScript/import errors. |
| Port 3000 in use | Use another port: `npm run dev -- -p 3001` (or any free port). |
| Styles look wrong | Ensure `src/app/globals.css` and Tailwind are not removed; run `npm run build` again. |

---

For a guided learning path, see **TUTORIAL.md**. For minimal run instructions, see **QUICKSTART.md**.

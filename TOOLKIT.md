# 🧠 Capstone Toolkit: Spendly — Expense Tracker

**Title:** "Prompt-Powered Kickstart: Building a React Expense Tracker with AI Assistance"
**Student:** Wise Munene
**Course:** AIDV-PT10 — Using GenAI to Support Software Development
**Program:** Moringa School Software Engineering
**GitHub:** [spendly-expense-tracker](https://github.com/YOUR_USERNAME/spendly-expense-tracker)

---

## 1. Title & Objective

### What technology did I choose?
**React 18** as the core UI framework, with **Recharts** for data visualization, **Lucide React** for icons, and **Vite** as the build tool. No backend — all data lives in the browser via `localStorage`.

### Why did I choose it?
I'm already comfortable with the basics of React, but I wanted to push into territory I hadn't fully explored: custom hooks, derived state with `useMemo`, data visualization with a third-party library, and building a responsive two-panel layout from scratch.

This felt like the right project to use AI not as a crutch, but as a senior developer I could consult — someone to review my architecture decisions, catch bugs in my logic, and explain *why* certain patterns are better, not just *what* to do.

### What's the end goal?
A fully functional personal finance tracker called **Spendly** that:
- Lets users log expenses with a name, amount, category, date, and note
- Groups and displays expenses by date within a monthly view
- Lets users navigate back through past months
- Shows a stats dashboard (total spent, transaction count, top category, daily average)
- Visualizes spending with a **pie chart** (by category) and **bar chart** (daily pattern)
- Persists all data to `localStorage` — survives page refreshes with no backend
- Is fully responsive on mobile and desktop

---

## 2. Quick Summary of the Technology

### React
React is a JavaScript library for building user interfaces through a tree of reusable components. Each component manages its own state and receives data from parent components via props. React's hook system (`useState`, `useEffect`, `useMemo`, `useCallback`) allows functional components to handle complex logic cleanly.

**Where it's used:** Facebook, Instagram, Airbnb, Notion, Linear, and thousands of production apps worldwide.

**Real-world example:** The Notion sidebar is a React component tree — each workspace, page, and settings panel is its own component managing its own collapsed/expanded state.

### Recharts
Recharts is a composable charting library built on top of React and D3. Instead of configuring charts through a JavaScript object (like Chart.js), you compose them with JSX — `<PieChart>`, `<BarChart>`, `<Cell>`, `<Tooltip>` etc. This makes it feel native to React.

### Vite
Vite is a modern build tool and development server. It's significantly faster than Create React App because it uses native ES modules during development instead of bundling everything upfront. With Node.js v22, Vite is the recommended choice over CRA.

---

## 3. System Requirements

| Requirement | Version |
|---|---|
| OS | Windows / macOS / Linux |
| Node.js | v18 or higher (v22 used in this project) |
| npm | v8 or higher |
| Editor | VS Code (recommended) |
| Browser | Chrome or Firefox |

Check your Node version:
```bash
node --version
```

---

## 4. Installation & Setup

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/spendly-expense-tracker.git
cd spendly-expense-tracker

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app runs at **http://localhost:5173**

> ⚠️ **Note:** This project uses **Vite**, not Create React App. If you see `react-scripts: not found`, that means you're running `npm start` — use `npm run dev` instead.

### If you hit the file watcher limit (Linux)
On some Linux systems you may see `ENOSPC: System limit for number of file watchers reached`. Fix it with:

```bash
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf && sudo sysctl -p
```

---

## 5. Minimal Working Example

The backbone of the entire app is the `useExpenses` custom hook. This is the pattern I was most proud of — all data logic lives in one place, and components just consume it cleanly.

```js
// src/hooks/useExpenses.js
import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'spendly_expenses';

const loadExpenses = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    // If localStorage is corrupted, start fresh
    return [];
  }
};

export const useExpenses = () => {
  const [expenses, setExpenses] = useState(loadExpenses);

  // Sync to localStorage every time expenses change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = useCallback((expense) => {
    setExpenses(prev => [{ ...expense, id: Date.now().toString() }, ...prev]);
  }, []);

  const deleteExpense = useCallback((id) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  }, []);

  return { expenses, addExpense, deleteExpense };
};
```

**What this does:** Any expense added via the form is immediately saved to `localStorage`. When you refresh the page, `loadExpenses()` reads from storage and restores your data. No database, no API — it just works.

**Expected output:** Add an expense → refresh the page → it's still there.

---

## 6. AI Prompt Journal

This section documents the actual prompts I used with Claude (claude.ai) throughout the build, what I learned from each, and which course principle it reflects.

---

### Prompt 1 — Designing the architecture before writing any code

**Prompt used:**
> "I'm building a React expense tracker with no backend — everything in localStorage. Features needed: add/delete expenses, category system, monthly view with prev/next navigation, pie chart for category breakdown, bar chart for daily spending, and a stats panel showing totals and month-over-month comparison. I'm comfortable with React hooks. Help me design the component structure and folder layout before I write any code."

**AI response summary:**
Suggested a `useExpenses` custom hook to centralize all data logic, separate components for each UI concern (modal, list, charts, stats cards, month navigation), and a `constants.js` for shared data like the category definitions. Recommended using `useMemo` to derive filtered data instead of storing it as separate state.

**My reflection:**
This was the most valuable prompt of the entire project. Taking 10 minutes to design the architecture with AI before writing code saved hours of refactoring later. The suggestion to use `useMemo` for derived state was something I knew about but hadn't thought to apply here — it prevented the bug where filtering by category would trigger unnecessary re-renders.

**Principle applied:** *Communicate Clearly* — giving full context (features, constraints, skill level) produced a specific, actionable architecture rather than a generic answer.

---

### Prompt 2 — Verifying my localStorage pattern

**Prompt used:**
> "I want to load React state from localStorage on mount and keep it in sync. Here's what I have: [pasted my initial useExpenses code]. Can you verify if this follows React best practices and flag any edge cases I might have missed?"

**AI response summary:**
Confirmed the lazy initializer pattern `useState(loadExpenses)` was correct and efficient — it only runs once on mount. Flagged two issues I missed: (1) no `try/catch` around `JSON.parse`, which would crash the app if localStorage held corrupted data, and (2) no handling for `localStorage.getItem` returning `null` on first load.

**My reflection:**
Both were real bugs I would have shipped. This is exactly what the *Verify* principle teaches — don't just ask AI to write the code, show it what you've written and ask it to break it. I rewrote the function myself after understanding the issues, rather than copy-pasting the fix.

**Principle applied:** *Verify* — I showed my code first, then asked AI to stress-test it.

---

### Prompt 3 — Learning Recharts from scratch

**Prompt used:**
> "I've never used Recharts before but I know React well. I want to build two charts: a donut pie chart showing expense breakdown by category with a custom tooltip, and a bar chart showing daily spending across a month. Before showing me code, can you explain the key mental model for how Recharts works — how components compose together and how data flows?"

**AI response summary:**
Explained that Recharts works like a Russian nesting doll — `<ResponsiveContainer>` wraps everything for sizing, `<PieChart>` holds a `<Pie>` which holds `<Cell>` components for individual slices. The `content` prop on `<Tooltip>` accepts a custom React component for full control over the tooltip UI. Data is passed as a plain array of objects with specific key names matching `dataKey` props.

**My reflection:**
Asking for the mental model before the code was the right call. When I later hit the bug where all pie slices were the same color (Prompt 4), I understood immediately why — because I understood how `<Cell>` worked. If I'd just copy-pasted the implementation, I would have had no idea how to fix it.

**Principle applied:** *Drive your own learning* — concepts before implementation.

---

### Prompt 4 — Debugging: pie chart showing one color

**Prompt used:**
> "My Recharts PieChart renders but every slice is the same grey color. My data array has a `color` field on each entry. I'm passing `fill` directly to the `<Pie>` component. Here's my current code: [pasted Charts.jsx]"

**AI response summary:**
Identified the issue immediately: `fill` on `<Pie>` sets a default color for the whole chart, not per-slice. To get per-slice colors, each slice needs its own `<Cell fill={entry.color} />` child component inside `<Pie>`. The mapping has to be explicit.

**My reflection:**
This took me 20 minutes of reading docs to not find, and AI solved it in seconds. But more importantly — because I understood the mental model from Prompt 3, the fix made complete sense. I wasn't just applying a patch; I understood *why* it works that way. I verified the fix in the browser before moving on, as the course taught.

**Principle applied:** *Verify* — tested the fix before accepting it as correct.

---

### Prompt 5 — Refactoring expense grouping logic

**Prompt used:**
> "I'm grouping my expenses array by date using a traditional for loop with an if statement and pushing to an object. It works but feels messy. Here's the code: [pasted snippet]. Is there a more idiomatic JavaScript way to do this, and can you explain why it's considered better — not just show me the new version?"

**AI response summary:**
Suggested `Array.reduce()` to build the grouped object in a single declarative pass. Explained that `reduce` communicates intent to other developers — it signals "I am transforming this array into a single accumulated value." The for loop approach, while functional, uses mutation which can cause subtle bugs in more complex scenarios.

**My reflection:**
I rewrote the function myself using `reduce` after understanding the explanation, rather than copying it directly. This is exactly the kind of incremental improvement the refactoring module talked about — not rewriting everything, but improving one piece at a time with understanding.

**Principle applied:** *Know your words* — understanding terms like "declarative", "mutation", and "reduce" let me ask a precise question and fully understand the answer.

---

### Prompt 6 — Debugging a real environment error

**Prompt used:**
> "I'm getting this error when running npm start with Node v22: `Cannot find module 'ajv/dist/compile/codegen'`. My project uses react-scripts 5.0.1. Here's the full stack trace: [pasted error]. What's causing this and what's the cleanest fix?"

**AI response summary:**
Explained that `react-scripts` (Create React App) has known compatibility issues with Node.js v18+ due to outdated internal dependencies like `ajv`. The recommended fix is to migrate to **Vite**, which is actively maintained and designed for modern Node versions. Provided migration steps.

**My reflection:**
This was the most frustrating debugging session of the project — the error was completely cryptic and nothing in the message pointed to the real cause. AI translated a confusing dependency conflict into a clear diagnosis. This maps directly to the *Tracing Error Messages* module — understanding the root cause rather than just applying a workaround.

**Principle applied:** *Verify* — I understood why CRA was broken before switching to Vite, so I wasn't just blindly following instructions.

---

### Prompt 7 — Generating and refining the README

**Prompt used:**
> "Generate a professional README.md for my React expense tracker called Spendly. Tech stack: React 18, Vite, Recharts, Lucide React, localStorage. Features: [listed all features]. Include: project overview, features list, tech stack table, Vite installation steps, folder structure, and a section about the AI prompt journal. Write it like a real open source project README, not a school assignment."

**AI response summary:**
Generated a complete README with all sections. I then manually updated the folder structure to match my actual files, corrected the install commands, and added real context from my development experience.

**My reflection:**
The first draft was about 80% there. The remaining 20% — accuracy and personalization — required me to review it critically and edit it myself. AI generates the draft; the developer owns the final output.

**Principle applied:** *Communicate Clearly* — specifying tone ("not a school assignment") directly shaped the output quality.

---

## 7. Common Issues & Fixes

### Issue 1: `react-scripts` not found / Node v22 incompatibility

**Error:**
```
Cannot find module 'ajv/dist/compile/codegen'
```

**Cause:** Create React App is no longer actively maintained and has internal dependency conflicts with Node.js v18+.

**Fix:** Use Vite instead:
```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install recharts lucide-react
npm run dev
```

---

### Issue 2: `ENOSPC` — file watcher limit reached

**Error:**
```
Error: ENOSPC: System limit for number of file watchers reached
```

**Cause:** Linux systems cap the number of files that can be watched simultaneously. Large React projects hit this limit.

**Fix:**
```bash
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf && sudo sysctl -p
```

---

### Issue 3: Recharts pie chart showing single color

**Cause:** `fill` on `<Pie>` sets a global color. Per-slice colors require explicit `<Cell>` children.

**Fix:**
```jsx
<Pie data={data} dataKey="value">
  {data.map((entry, i) => (
    <Cell key={i} fill={entry.color} />
  ))}
</Pie>
```

---

### Issue 4: `require is not defined` in Vite

**Cause:** Vite uses native ES modules. `require()` is CommonJS and doesn't work in Vite.

**Fix:**
```js
// ❌ Doesn't work in Vite
const { CATEGORY_MAP } = require('./data/constants');

// ✅ Correct
import { CATEGORY_MAP } from './data/constants';
```

---

### Issue 5: `useMemo` not recomputing when expected

**Cause:** Missing a `useCallback` function in the `useMemo` dependency array.

**Fix:** Include all hook-returned functions that the memo depends on explicitly in the dependency array.

---

## 8. My Learning Reflection

Going into this project, I thought I knew React well enough. This capstone showed me how much I was still doing by instinct rather than by principle.

The biggest shift was learning to **consult AI like a senior developer, not use it like a search engine.** When I asked vague questions, I got vague answers. When I showed my code, explained my thinking, and asked specific questions — I got responses that actually changed how I write code.

The three habits I'm taking from this project into my career:

1. **Design before building.** Ten minutes planning architecture with AI saves hours of refactoring.
2. **Show your work.** Pasting your actual code and asking "what's wrong with this?" is more valuable than asking "how do I do X?"
3. **Understand the fix, not just apply it.** Every time AI suggested something, I made sure I could explain it back before using it. If I couldn't explain it, I wasn't ready to ship it.

---

## 9. References

| Resource | Link |
|---|---|
| React Official Docs | https://react.dev |
| Vite Documentation | https://vitejs.dev |
| Recharts Documentation | https://recharts.org/en-US |
| Lucide React Icons | https://lucide.dev |
| MDN — localStorage | https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage |
| MDN — Array.prototype.reduce | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce |
| CSS Custom Properties | https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties |
| Moringa School AIDV Course | https://training.moringaschool.com/courses/15 |
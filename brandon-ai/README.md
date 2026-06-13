# BrandON AI

> A living brand book platform for designers, developers, and copywriters.

BrandON AI is a full-stack brand management SaaS built in React. It lets teams build, manage, and share interactive brand books — with AI-powered document import, multi-palette colour systems, and a modular bento-grid interface.

---

## Features

- **Brand Book Library** — Organise brand books into projects with full CRUD
- **8 Brand Modules** — Identity, Voice & Tone, Value System, Logos, Colour Schemes, Typography, Social Media, Invoice & Contracts
- **Bento Grid Overview** — Card-based overview with drill-down per module
- **Module Tabs** — Switch between modules directly without modals
- **AI Import (Claude)** — Upload PDF/Markdown docs; Claude extracts and populates all fields automatically
- **Multi-Palette Colour System** — Named palettes (Main, Secondary, Monochrome, Alt, Seasonal) with 5 role-based colour slots each
- **Logo Upload** — Store and display logo images (base64)
- **Hover-to-Copy** — Copy any text, hex code, or field value with one click
- **Missing Elements Sidebar** — Collapsible right-hand panel showing all incomplete fields
- **Download Brand Kit** — Export as print-ready PDF (browser print) or Markdown
- **9 Themes × Light/Dark** — Obsidian, Arctic, Ember, Sage, Cobalt, Crimson, Quartz, Slate, Midnight
- **Persistent Storage** — All data saved via `window.storage` (Claude.ai) or `localStorage`

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Build for production

```bash
npm run build
```

---

## Tech Stack

- **React 18** + hooks
- **Vite** — build tool
- **Anthropic Claude API** — AI document parsing (`claude-sonnet-4-20250514`)
- **CSS-in-JS** — all styles injected via `<style>` tags, zero external CSS dependencies

---

## Storage

The app uses `window.storage` when running inside Claude.ai artifacts. For standalone deployment, swap the storage calls in the `useEffect` hooks at the bottom of `App.jsx` with `localStorage`:

```js
// Replace window.storage?.get("key") with:
const value = localStorage.getItem("key")

// Replace window.storage?.set("key", value) with:
localStorage.setItem("key", value)
```

---

## AI Import

The Import Files feature calls the Anthropic API directly from the browser. To use it in standalone mode you'll need to proxy the API call through a backend to keep your API key secure — or set it via an environment variable and a serverless function.

---

## License

MIT

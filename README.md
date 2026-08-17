# Better Start Interview — Prototype 1

A standalone, no-backend prototype of the Better Start personalization interview.

## What works

- Ten short interview screens with cards, text prompts, sliders and hard boundaries
- A live portrait that evolves with the answers
- Automatic local saving in the current browser
- A sample personalized Reader preview
- Downloadable JSON profile for later database/import work
- Responsive mobile layout

No existing Better Start Reader or video project is touched. Public account URLs are only saved locally; this prototype does not connect to external services.

## Run locally

```bash
pnpm install
pnpm dev
```

Then open `http://localhost:3000`.

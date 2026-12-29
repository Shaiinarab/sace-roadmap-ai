# AGENTS.md — SACE AI roadmap

## Project identity

Independent SACE student-learning initiative. This repository does not represent Zand Institute or another institution.

## Runtime and architecture

- Static Persian RTL website, published by GitHub Pages.
- index.html and stages.html are the site pages.
- assets/sace-diag.js is the shared diagnostic engine source for this roadmap family.
- assets/sace-pathway.css and assets/fonts.css provide the shared visual system and local fonts.
- No backend, Go server or htmx fragment endpoint exists. Do not add Go/htmx merely to standardize technology across repositories.
- TypeScript 7 is used only for strict type-checking of the shared browser JavaScript; runtime remains static browser JS.

## Build and verification

```bash
npm ci
npm run check
python3 -m http.server 8000
```

GitHub Pages copies committed static files. CI runs type-checking and diagnostic-configuration validation before deployment.

## Diagnostic integrity

- This is a short orientation self-check, not a standardized test, psychometric CAT, placement certification or CEFR assessment.
- A correct answer to one question does not prove mastery of a stage.
- Results must be phrased as a suggested starting point and topics to review.
- Keep the question configuration in index.html synchronized with the engine contract.
- Render untrusted/configured text with textContent/createElement; do not interpolate it into innerHTML.
- Accept only same-origin links or HTTPS external links. Do not open unsafe schemes.
- Preserve keyboard operation, aria-live announcements, visible focus and reduced-motion behavior.

## Curriculum and compute

- The path must have a CPU/local route; cloud compute and hosted APIs are optional and quota-limited.
- Do not claim free GPU, unlimited hosted access or region availability without a dated source.
- Model weights, datasets and software packages have separate licenses.
- Do not upload secrets, private data or confidential student work to public AI services.

## Shared assets

Other SACE roadmaps may carry copied versions of assets/sace-diag.js. When changing this canonical engine, document the version and list downstream repositories that need synchronization. Do not assume copies update automatically.

## Wants workflow

Before working on a wants item, read this file, README.md, AI-LEARNING.md and wants/README.md. Claim one open item, write only to its target_path, cite primary sources with URLs and access dates, and mark unverified access/cost as OPEN. Update wants.json and wants/README.md only after acceptance criteria are met.

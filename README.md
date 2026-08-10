# FAR Study Desk

FAR Study Desk is a browser-based CPA FAR study workspace. It combines
blueprint-aligned study guides, the uploaded F1-F6 course-note summaries, MCQ
practice, task-based simulations, formula drills, timed testlets, full exam
rehearsal, and local progress tracking.

## What Is Included

- Study library organized by FAR content area and topic
- F1-F6 course guide modules mapped back to blueprint topics
- CPA-style MCQs with instant rationales and review links
- Task-based simulations with exhibits, grading, and saved attempts
- Formula drills for rules, thresholds, calculations, and entries
- Mini testlet and full FAR rehearsal modes
- Progress dashboard with readiness, weak-area, simulation, drill, and exam signals

Progress is stored in the browser with `localStorage`; there is no account,
backend database, or external tracking.

## Development

Install dependencies once:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Run quality checks:

```bash
npm run lint
npm run build
```

## Project Map

- `app/` contains Next.js App Router routes and metadata files.
- `components/` contains client UI flows for practice, exams, progress, and simulations.
- `data/` contains FAR topics, guides, questions, simulations, drills, and blueprint metadata.
- `lib/` contains grading, readiness, progress, storage, and question-selection logic.
- `types/` contains shared TypeScript models.

## Notes

This app is a study aid, not official CPA Exam scoring software. The full exam
mode reports a local raw-score proxy so you can track readiness over time.

## Deployment

Build the app before deployment:

```bash
npm run build
```

The app is a standard Next.js App Router project and can be hosted anywhere
that supports `next build` and `next start`.

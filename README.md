# IntelliLearn Binary Search

Walk through binary search, examine the shrinking search interval and check understanding in a guided lesson.

**React · TypeScript · Vite**

## How it works

The runnable lesson is in `vite-project/`. The legacy-prototype folder contains an incomplete experiment with provider calls disabled. The lesson uses browser storage to retain progress.

## Run locally

Use Node.js 22 with npm. Start inside the nested Vite application.

```powershell
cd vite-project
npm ci
npm run dev
```

## What to check

Choose 17 for a one-step match, 3 and 42 for the endpoints, or 20 for a missing value. Refresh midway to check that the selected target and step survive. Test again in a fresh browser profile.

## Verification

Run from the project root.

```powershell
cd vite-project
npm run build
```

## Scope and limitations

Keep credentials out of browser code. Only build the lesson in vite-project. The archived code is provided for reference.

## Restart the search walkthrough without losing quiz progress

Choose Restart search after advancing through the example to replay the same target from the beginning.

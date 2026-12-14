# Puppy Match: YY's Adventure 🐾

A timed, puppy-themed match-three puzzle game built with React and Vite.

## Play

Swap adjacent puppies to match three or more of a kind. Score enough points before the timer runs out to advance through Adventure levels, or chase your high score in Time Attack mode. Matching four or five puppies triggers stronger clears and grants bonus time.

## Develop locally

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

The workflow `.github/workflows/deploy.yml` builds and deploys the site on pushes to `main`. In **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.

The Vite base path is `/aliciashen922.github.io-puppy-match-/` and must match this repository name exactly (including the trailing hyphen).

Scores are saved in your browser's localStorage. Clearing site data resets the saved high score.

# Puppy Café 🐾

A cozy, playable puppy café game built with React + Vite.

## Run locally

1. Install Node.js (LTS): https://nodejs.org/
2. Open this folder in a terminal.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a GitHub repository and upload the contents of this folder.
2. Open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. The included workflow at `.github/workflows/deploy.yml` builds and deploys the site automatically after each push to `main` (or `master`).
4. If your repository is a project repository (not `username.github.io`), edit `vite.config.js` and change `base: './'` to `base: '/YOUR-REPOSITORY-NAME/'` if assets do not resolve correctly. For example, repository `puppy-cafe` uses `base: '/puppy-cafe/'`.
5. Push the change. Check the **Actions** tab for a successful deployment.

The game stores progress in the browser's localStorage. Clearing browser site data will reset that local save.

## Features

- Café scene with interactive puppy visitors
- Drink orders, preparation and serving
- Pet, treat and play interactions
- Coins and unlockable puppy collection
- Café decoration shop
- Friendship progress and achievements
- Responsive layout and local save

# Sandeep Kohar — Portfolio

Personal portfolio for **Sandeep Kohar** (Web Developer & Graphics Designer), built with React, TypeScript, Tailwind CSS, Vite, and Express.

## Run Locally

Requires **Node.js 22+**.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build & Preview

```bash
npm run build
npm run preview
```

Or run with the Express backend:

```bash
npm run build
NODE_ENV=production npm start
```

## Deploy to GitHub Pages

This repository includes `.github/workflows/deploy-pages.yml` to automatically type-check, test, build, and deploy to GitHub Pages on every push to `main` (or `master`).

1. Push your code to GitHub.
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Wait for the **Deploy Portfolio to GitHub Pages** workflow in the **Actions** tab to complete.

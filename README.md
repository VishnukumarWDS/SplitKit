<div align="center">
  <img src="assets/splitkit-banner.png" alt="SplitKit Banner" width="100%" />
  <br />
  <img src="assets/splitkit-logo.png" alt="SplitKit Logo" width="220" />

  <p><strong>A simple, privacy-first toolkit for everyday PDF and document tasks.</strong></p>
</div>

SplitKit includes browser-based PDF tools and optional server-powered Office conversions. Browser tools process files locally; files sent to the optional conversion engine leave your device.

## Features

- Merge PDFs, split every page, rotate pages, and add a text watermark.
- Convert JPG/PNG images to PDF and export all PDF pages as a ZIP of JPGs.
- Optional engine tools for Word, Excel/CSV, PowerPoint, compression, OCR, and repair.
- Responsive interface designed for GitHub Pages and the included SplitKit brand assets.

## Run locally

Requires Node.js 20 or newer.

```sh
npm ci
npm run dev
```

Vite prints the local development URL after startup.

## Optional conversion engine

The browser-only tools work without a backend. To enable the server tools:

1. Create a Docker Space on Hugging Face named `splitkit-engine` and deploy the contents of `backend/`.
2. Set `VITE_ENGINE_URL` to the Space URL in a local `.env` file (see `.env.example`).
3. Add a Hugging Face write token as the repository Actions secret `HF_TOKEN` to enable workflow syncs.
4. Confirm the deployed Stirling-PDF version exposes the configured API endpoints and permits browser CORS requests from the GitHub Pages origin.

The free Space may sleep or have resource limits. Do not send sensitive documents to a server unless you trust and control that deployment.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the frontend when `main` is updated. In repository **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.

The expected project URL is `https://vishnukumarwds.github.io/SplitKit/`. Set the repository Actions variable `VITE_ENGINE_URL` if you want to configure the engine for the Pages build; the server sync itself is skipped when `HF_TOKEN` is not present.

## License

MIT

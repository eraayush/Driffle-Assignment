## Getting Started

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

You can start editing the app in `src/app` (notably `app/page.tsx`). The page auto-updates as you edit files.

## Project Overview

- Language persistence using `localStorage` and a small detector in `src/lib/languageDetector.ts`.
- Product search uses a saga that calls the external DummyJSON API and maps results into the app's `Product` shape.

## API / Search

This project uses the DummyJSON search endpoint in the saga:

- Request: `https://dummyjson.com/products/search?q={query}`
- Example: search for "Headphones":

```text
https://dummyjson.com/products/search?q=Headphones
```

Results are mapped to the local `Product` type in `src/lib/sagas/productsSaga.ts` (thumbnail → image, id → string).

If you want to use a different API, replace the fetch in the saga and adjust the mapping.

## Language Behavior

- The app prefers a saved language from `localStorage` when present.
- If no saved preference exists, it falls back to the browser locale (`navigator.language`) and defaults to English (`en`) if the detected locale is not Spanish (`es`).
- The language helper lives in `src/lib/languageDetector.ts`. For clarity, consider calling the helper `getInitialLanguage()` to avoid confusion with the Redux action `initializeLanguage`.

## Testing / Manual Checks

1. Start the dev server.
2. Open the console in your browser to see saga logs when searching.
3. Try searching for terms like `Headphones`, `phone`, or `laptop` to see real API results.
4. Switch language using the header buttons — the preference is saved to `localStorage`.

## Clone and run locally

If you want to clone this repo and run it on your machine:

```bash
# clone the repo
git clone https://github.com/<your-org>/<your-repo>.git
cd <your-repo>

# install dependencies (npm/yarn/pnpm)
npm install
# or
yarn install
# or
pnpm install

# run the dev server
npm run dev
```

Notes:
- Replace `https://github.com/<your-org>/<your-repo>.git` and `<your-repo>` with the repository URL/name.
- On Windows use PowerShell or Git Bash for the same commands.
- Ensure Node.js (v16+) and your package manager (npm/yarn/pnpm) are installed.

## Learn More

See the Next.js docs for details on the App Router and server/client components: https://nextjs.org/docs

---
If you'd like, I can also add a short `CONTRIBUTING.md` or change the helper name to `getInitialLanguage()` to reduce confusion between similarly named functions.

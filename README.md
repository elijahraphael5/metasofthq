# metasofthq

The website of Metasoft Limited, built with Next.js. It is exported as plain files and served by nginx.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:4322.

## Edit it

- `lib/content.js`: services, email, company details and the form choices
- `lib/products.json`: products
- `app/globals.css`: colours, type and layout
- `lib/hero.js`, `lib/drawings.js`: the animated drawings

Change `UPDATED` in `lib/content.js` when the text changes.

## Deploy it

Build the `Dockerfile`. The site listens on port 3000, and `/healthz` is the health check.

# Nexlevr Certificate Lookup

Intermediate track, Quest 2 of the Nexlevr AI-Native Full Stack internship. A certificate lookup page that checks an ID against a JSON list through an API route, like the verify section on nexlevr.app.

**Live site:** https://nexlevr-verify.vercel.app

## What it does

- Enter a certificate ID and press Verify
- Accepts the full code (`NXL-0001`) or the numbers alone (`1`)
- A valid ID shows the certificate details; a wrong ID is rejected with a message
- "Check another ID" resets the form

## How it works

- `data/certificates.json` holds the list of valid certificates
- `app/api/verify/route.ts` is the API route. It cleans up the ID, finds the match and returns only that one record, never the whole list
- `lib/verify.ts` normalizes IDs, so `1`, `0001` and `nxl-1` all become `NXL-0001`
- The page calls the API with `fetch` and shows the result

## API

```
GET /api/verify?id=NXL-0001
```

- `200` with `{ "valid": true, "certificate": { ... } }` for a valid ID
- `404` with `{ "valid": false, "error": "..." }` when no certificate matches
- `400` when the input is not a valid ID shape

## Note on the data

The entries in `certificates.json` are **sample data** made up for this task. They are not Nexlevr's real certificate registry.

## Built with

Next.js (App Router, route handlers), Tailwind CSS, deployed on Vercel.

## Run it locally

```bash
git clone https://github.com/ahlamnuru/nexlevr-verify.git
cd nexlevr-verify
npm install
npm run dev
```

---

Made by Ahlam Nuru Abdu
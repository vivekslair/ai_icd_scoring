# AI ICD Coding Assistant

A modern React, TypeScript, and Tailwind CSS mockup for an AI ICD Coding Assistant module in a hospital application using IQVIA Arcus Air HIS replicated EMR/EHR data.

The demo uses mock JSON-style data only. There is no backend.

## Features

- Patient search by patient ID, name, or phone number
- ICD coding workspace with EMR, notes, labs, medications, discharge summary, and coding tabs
- AI-suggested ICD-10 codes with confidence, status, category, and evidence counts
- Human review actions: accept, reject, edit, and view evidence
- Evidence side drawer using doctor notes, nursing notes, labs, medications, and discharge summary
- Potentially missed diagnosis detection
- ICD review and approval screen
- Audit trail timeline
- Dashboard metrics
- Railway-ready static deployment

## Local Development

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Production Build

```bash
npm run build
npm run start
```

`npm run start` serves the built Vite app from `dist` using `serve`.

## Railway Deployment

1. Push this project to a Git repository.
2. Create a new Railway project from the repository.
3. Railway will use `railway.json`.
4. Build command: `npm run build`
5. Start command: `npm run start`

Railway provides the `PORT` environment variable automatically, and the app serves the static build on that port.

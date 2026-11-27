# PulseWorks AI

A React task workspace with a dashboard, task list, and task creation and status
management.

## Requirements

- Node.js
- npm

## Run locally

```powershell
cd client
npm install
npm run dev
```

## Available scripts

Run these commands from the `client` directory:

- `npm run dev` starts the Vite development server.
- `npm run build` type-checks the app and creates a production build.
- `npm run lint` runs ESLint.

Task data currently lives in browser memory and resets when the app reloads.
Server-side authentication, persistence, file uploads, and AI features are not
implemented in this frontend yet.

# PulseWorks AI

A React task workspace with dashboard, task management, analytics, and workspace
settings.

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

## Workspace pages and external data

Use the workspace navigation to switch between Dashboard, Tasks, Analytics, and
Settings. Page selection is reflected in the URL hash, so browser back/forward
navigation works without requiring server-side route configuration.

Analytics also requests up to 20 public todo records from
[DummyJSON](https://dummyjson.com/docs/todos). The response is validated before
use, and the page displays aggregate counts only; this sample is kept separate
from local workspace tasks. The request uses no API key or user data and is
cancelled when the Analytics page is left. If the service is unavailable, the
page shows an error and allows a retry.

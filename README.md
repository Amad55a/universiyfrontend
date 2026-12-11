# UniCORE frontend

Install dependencies and run the local frontend:

```sh
npm ci
test -e .env.development.local || cp .env.example .env.development.local
npm run dev
```

Vite serves the app at `http://localhost:5173`. API and socket requests use
`https://apii.unicores.tech` from `src/api/baseUrl.js`; no Vercel environment
variable is required. For the complete backend, MongoDB, Turnstile,
authentication, and PDF setup, see
[the local development guide](../backendunic/LOCAL_DEVELOPMENT.md).

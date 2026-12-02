# KEC Demo Project

## Requirements

- Node.js
- MongoDB

## Run locally

Configure the backend environment in `.env` using `.env.example` as a template, then:

```sh
npm install
npm start
```

In another terminal:

```sh
cd kec_demo_frontend
npm install
npm run dev
```

The backend runs on port `5000`; the Vite frontend runs on port `5173`.

## Deployment

Set `MONGO_URL`, `JWT_SECRET`, and `FRONTEND_URL` in the backend host's environment.
Set `VITE_API_URL` to the backend's public origin when building the frontend if the
frontend and API use different hosts. For a same-origin deployment, the frontend
uses relative API URLs by default.

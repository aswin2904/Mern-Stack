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

This repository includes a Render Blueprint in `render.yaml` for the API.

1. Create a MongoDB Atlas cluster and database user. Add the backend host to the
   cluster's network access list and copy the Atlas connection string.
2. In Render, create a Blueprint from this repository. Set `MONGO_URL` to the
   Atlas connection string and provide a temporary `FRONTEND_URL`; keep the
   generated `JWT_SECRET`.
3. In Vercel, import this repository and set the project root to
   `kec_demo_frontend`. Set `VITE_API_URL` to the Render API's public URL, then
   deploy.
4. Update Render's `FRONTEND_URL` to the final Vercel origin and redeploy the API.

Never commit `.env` files or put secrets in frontend variables. `VITE_API_URL` is
public configuration, not a secret. For continuous availability, choose an
always-on Render plan; free instances may spin down when idle.

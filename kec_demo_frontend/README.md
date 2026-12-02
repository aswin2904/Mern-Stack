# KEC Demo Storefront

## Local development

Install dependencies and start the Vite development server:

```sh
npm install
npm run dev
```

In development, the frontend uses the backend at `http://127.0.0.1:5000` by default.

## Production

Create a production build with `npm run build`. Vercel can deploy this folder as the
project root; `vercel.json` keeps client-side routes working on refresh.

Set `VITE_API_URL` to the backend's public origin in Vercel before building. This is
public configuration, not a secret. For a same-origin deployment, the frontend uses
relative API URLs by default.

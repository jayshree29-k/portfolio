# Jayshree Baraniya — Portfolio

Responsive React portfolio built with Vite.

## Run locally

```sh
npm install
npm run dev
```

## Deploy for free with Netlify Drop

1. Build the static site with `npm run build`.
2. Open [Netlify Drop](https://app.netlify.com/drop) and sign in or create a free account.
3. Drag the generated `dist` folder onto the page.
4. Netlify publishes the site and gives you a shareable `*.netlify.app` link.

To publish updates, rebuild with `npm run build` and deploy the new `dist` folder.

The contact form's Formspree endpoint is read from `VITE_FORMSPREE_ENDPOINT`. Local builds use the value in `.env.local`. For Git-connected Netlify builds, add that same variable in the site's environment-variable settings before deploying.


# Narao Nihongo — Deploy Guide

This folder is a static site. You can deploy it in under 2 minutes with **Netlify** (drag & drop) or **Vercel** (one command).

## Option A — Netlify (zero setup)
1) Go to https://app.netlify.com/drop
2) Drag & drop this entire folder.
3) Netlify will give you a live URL instantly.
4) Forms: submit a test once so Netlify auto-detects forms and starts collecting submissions.

## Option B — Netlify via Git (keeps updates synced)
1) Create a new GitHub repo and push these files.
2) In Netlify, "Add new site" → "Import an existing project" → connect GitHub repo.
3) Build settings:
   - **Build command**: (leave blank)
   - **Publish directory**: `.`
4) Click Deploy.
5) Set your custom domain and HTTPS from Netlify settings.

## Option C — Vercel (CLI)
1) Install Vercel CLI: `npm i -g vercel`
2) In this folder, run: `vercel --prod`
3) Accept defaults when prompted (it's a static site).

## Optional — Enable live chat
Open `assets/js/main.js` and add:
```js
integrateChat('crisp', 'YOUR_CRISP_WEBSITE_ID');
// or:
// integrateChat('tawk', 'YOUR_TAWK_PROPERTY_ID/DEFAULT');
```

## Update sitemap & robots
Replace `https://example.com` with your real domain in:
- `/sitemap.xml`
- `/robots.txt`

## Inline editing (quick copy edits)
Append `?edit=1` to any page URL to make key text areas editable in the browser.

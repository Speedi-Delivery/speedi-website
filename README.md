# Speedi — UNC's #1 Delivery Service

Static marketing site for Speedi delivery (Chapel Hill, NC). Plain HTML/CSS/JS — no build step.

## Local dev

```
python3 -m http.server 8741
```

## Deploy

Cloudflare Workers Builds deploys the `main` branch to www.speedi.delivery as static files. There is no build step.

When you change `styles.css` or `script.js`, bump the `?v=` date on both links in every page so returning visitors get the new files.


# Narao Nihongo — Japanese Language Learning Website

This is a bilingual (English/Japanese) static website for **Narao Nihongo**, an online Japanese language teaching service.

## Features
- **Hero Carousel** with 3 banners (Foreigners, Kids, Professionals)
- **Bilingual**: English (`/index.html`) & Japanese (`/ja/index.html`)
- **SEO**: meta tags, OpenGraph, sitemap, robots.txt
- **Enrollment form** (Netlify-compatible)
- **Feedback form** (Netlify-compatible)
- **Scenario-based courses** (N5–N2, conversation)
- **Responsive** design
- **Inline editing**: append `?edit=1` to any page to make text editable

## File Structure
```
.
├── index.html          # English home page
├── ja/index.html       # Japanese home page
├── assets/css          # Styles
├── assets/js           # Scripts
├── assets/img          # Images and banners
├── sitemap.xml
├── robots.txt
└── README.md
```

## Local Preview
1. Download and unzip.
2. Open `index.html` in your browser.

## Deploy to Netlify (recommended)
1. Push this code to a GitHub repo.
2. In Netlify: **New site from Git** → select repo.
3. Build settings:
   - **Build command**: *(leave blank)*
   - **Publish directory**: `.`
4. Click **Deploy site**.

## Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel --prod` in this folder.

## Update Domain in Sitemap & Robots
Replace `https://example.com` in `sitemap.xml` and `robots.txt` with your real domain.

---
© 2025 Narao Nihongo

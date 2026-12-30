# MFlix 🎬

A movie search app with a plum and olive look.

**Live:** https://m-flix-two.vercel.app

## Features
- Search movies by name
- Poster grid of results
- Detail page with rating, cast and plot
- Watchlist saved in the browser
- Pagination for long result lists

## Tech stack
React, Vite, Tailwind CSS, React Router, TMDB API, Vercel

## How it works
Some Indian internet providers have blocked TMDB, so the browser calls a vercel serverless function, which calls TMDB. This also keeps the API token out of the frontend. Posters are loaded through a Vercel rewrite.

## Run locally
```bash
npm install
npm run dev
```
Local development uses the live API through the Vite proxy.

This product uses the TMDB API but is not endorsed or certified by TMDB.
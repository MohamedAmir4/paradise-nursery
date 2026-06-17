# Paradise Nursery

A React + Redux shopping application for browsing and purchasing houseplants.

## Features

- **Landing Page** – Background image, company name, description, and Get Started button
- **Product Listing Page** – 18 houseplants across 3 categories with Add to Cart
- **Shopping Cart Page** – Full cart management with quantity controls and checkout
- **Redux State Management** – Cart state via `@reduxjs/toolkit`

## Tech Stack

React · Redux Toolkit · React Router · Vite

## Getting Started

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

```bash
npm install gh-pages --save-dev
# Add to package.json: "homepage": "https://<username>.github.io/paradise-nursery"
# Add scripts: "predeploy": "npm run build", "deploy": "gh-pages -d dist"
npm run deploy
```

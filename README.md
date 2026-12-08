# FoodieHub — Next.js Food & Recipe Explorer

A responsive full-stack/frontend web application built with **Next.js (App Router)**, **React**, **Tailwind CSS**, and **daisyUI** that fetches food items from an external REST API, displays rich food cards with fallback image handling, and renders detailed recipe, nutrition, and pricing views.

## Features

* **Foods Catalog (`/foods`):** Fetches dishes from the REST API, renders a responsive multi-column grid, shows loading skeletons via `<Suspense>`, and optimizes above-the-fold images.
* **Dynamic Food Details (`/foods/[foodId]`):** Displays dish imagery, category, cuisine, rating, listed price, Dhaka price range estimates, per-serving nutrition breakdown, ingredients list, and step-by-step preparation instructions.
* **Shared Navigation Header:** Sticky navigation header across routes with quick access to Home, Foods, Posts, and Todos.
* **Resilient Image & Hydration Handling:** Configured `images.remotePatterns` for Cloudinary, safe image fallbacks, and clean hydration handling.

## Tech Stack

* **Framework:** Next.js (App Router)
* **UI & Styling:** React, Tailwind CSS, daisyUI
* **API Source:** `https://phi-lab-server.vercel.app/api/v1/lab/foods`
* **Image Hosting:** Cloudinary (`res.cloudinary.com`)

## Project Structure

```text
src/
├── app/
│   ├── foods/
│   │   ├── [foodId]/
│   │   │   └── page.jsx
│   │   ├── loading.jsx
│   │   └── page.jsx
│   ├── posts/
│   │   └── page.jsx
│   ├── todos/
│   │   └── page.jsx
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── FoodCard.jsx
│   └── Header.jsx
└── ...
```

## Getting Started Locally

1. **Clone the repository**
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the app.

## Build for Production

```bash
npm run build
npm start
```
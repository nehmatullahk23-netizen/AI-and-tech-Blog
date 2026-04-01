# TechPulse Blog (React + Express + MongoDB)

A production-ready full-stack tech blog with a neon dark UI, public blog pages, and admin management panel.

## Features

- **Frontend (React + Vite)**
  - Home page with latest posts, search, category/tag filters, pagination, sidebar, and loading skeletons
  - Single post page with Markdown rendering and dynamic SEO tags
  - Responsive neon-dark UI
  - Admin dashboard (no auth) to create/update/delete posts, manage categories, upload images, and preview markdown

- **Backend (Express + Mongoose)**
  - REST APIs for posts and categories
  - Local image upload endpoint (cloud-ready migration point)
  - MVC folder structure, centralized error handling, CORS, and env-based configuration
  - Vercel serverless adapter (`api/index.js`)

## Project Structure

```txt
/client    -> React app
/server    -> Express API + MongoDB models/controllers/routes
/api       -> Vercel serverless entrypoint
```

## API Endpoints

### Blog APIs
- `GET /api/posts` (supports `page`, `limit`, `search`, `category`, `tag`)
- `GET /api/posts/:id`
- `POST /api/posts`
- `PUT /api/posts/:id`
- `DELETE /api/posts/:id`

### Category APIs
- `GET /api/categories`
- `POST /api/categories`
- `DELETE /api/categories/:id`

### Upload API
- `POST /api/upload` with multipart form-data key `image`

## Database Schemas

- **Post**: title, slug, content, image, tags, category, seoTitle, seoDescription, timestamps
- **Category**: name, timestamps
- **Comment (optional-ready)**: post, authorName, content, isApproved, timestamps

## Setup (Local)

1. Clone and enter project.
2. Copy env template:
   ```bash
   cp .env.example server/.env
   cp .env.example client/.env
   ```
3. Set `server/.env`:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb+srv://nehmat:fAodBTtCwQUGZ5A7@first.9msi6u3.mongodb.net/techblog
   ```
4. Set `client/.env`:
   ```env
   VITE_API_URL=http://localhost:5000
   ```
5. Install dependencies:
   ```bash
   npm install
   npm run install:all
   ```
6. Start both apps:
   ```bash
   npm run dev
   ```
7. Open:
   - Client: `http://localhost:5173`
   - API: `http://localhost:5000/api/health`

## Deployment Notes

### Vercel (single project)
- `vercel.json` builds frontend via root `npm run build` and outputs `client/dist`.
- API is served by `api/index.js` (serverless handler around Express app) at `/api/*`.
- Required envs in Vercel Project Settings: `MONGO_URI` (and optionally `NODE_ENV`).
- Optional: set `VITE_API_URL` only if API is hosted on a different domain. Leave empty for same-origin `/api` calls.

### Netlify + Hosted Backend
- Deploy `client/` as static site (`npm run build`, publish `dist`).
- Deploy backend separately (Render/Railway/Fly/etc.).
- Set `VITE_API_URL` to your hosted backend URL.

## Admin Panel Usage

- Visit `/admin`.
- Create categories directly from admin panel.
- Create posts with markdown content and comma-separated tags.
- Upload image inside form before publish/update.


# Netlify — Full-Stack Streaming Platform (Netflix Clone)

A full-stack Netflix-inspired streaming platform built with **React.js**, **Vite**, **Tailwind CSS**, **Node.js**, **Express.js**, and **MongoDB**.

## Features

- **Authentication**: JWT-based registration, login, persistent sessions, and protected routes (`bcryptjs` password hashing).
- **Movie Browsing**: Featured hero banner, categorized horizontal carousels (`Trending`, `Top Rated`, `Action`, `Sci-Fi`, `Drama`, `Comedy`, `Horror`, `Documentary`), detail modal, and HTML5 video player.
- **Search & Filtering**: Live search across titles, descriptions, genres, and cast, with category filter pills.
- **Watchlist ("My List")**: Add/remove titles to a personal MongoDB-backed watchlist.
- **RESTful APIs**: Clean Express routes for `/api/auth`, `/api/movies`, and `/api/watchlist`.

## Project Structure

```text
Netlify/
├── client/                 # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── components/     # Navbar, HeroBanner, MovieRow, MovieCard, Modals
│   │   ├── context/        # AuthContext (auth + watchlist state)
│   │   ├── pages/          # Home, Search, Watchlist, Login, Register
│   │   └── services/       # Axios API client
│   └── vite.config.js      # Vite dev server + /api proxy
└── server/                 # Node.js + Express + MongoDB backend
    ├── src/
    │   ├── config/         # MongoDB connection
    │   ├── controllers/    # Auth, Movie, Watchlist handlers
    │   ├── middleware/     # JWT auth protection
    │   ├── models/         # User & Movie Mongoose schemas
    │   ├── routes/         # Express routers
    │   └── seed/           # Sample catalog seed script
    └── .env.example
```

## Setup & Running Locally

### Prerequisites
- **Node.js** (v18+) & **npm**
- **MongoDB** (local `mongod` or MongoDB Atlas URI)

### 1. Backend Setup
```bash
cd server
npm install
# Update .env if using a custom MONGO_URI or JWT_SECRET
npm run seed
npm run dev
```
The API server starts on `http://localhost:5000`.

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev
```
The Vite app starts on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.

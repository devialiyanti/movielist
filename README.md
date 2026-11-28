# MovieList — Discover Movies

Aplikasi katalog film menggunakan React, React Router, dan TMDB API.

## Menjalankan

1. Ambil API Key (v3 auth) di https://www.themoviedb.org/settings/api
2. Salin `.env.example` menjadi `.env`, lalu isi `VITE_TMDB_API_KEY`
3. Jalankan:

```bash
npm install
npm run dev
```

## Struktur

```
src/
├── components/  Navbar, Footer, Message, MovieCard, MovieGrid, Pagination, NoteForm
├── context/     FavoritesContext (global state)
├── hooks/       useFetch, useLocalStorage
├── layouts/     MainLayout
├── pages/       HomePage, DetailPage, FavoritesPage
└── services/    tmdb.js (akses API)
```

## Deploy (Vercel)

Unggah ke GitHub, import di Vercel, lalu tambahkan environment variable `VITE_TMDB_API_KEY`.

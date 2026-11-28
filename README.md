# MovieList — Discover Movies

Aplikasi web katalog film berbasis React dan Vite yang terintegrasi dengan The Movie Database (TMDB) REST API v3. Proyek ini dikembangkan untuk memenuhi tugas mata kuliah Pengembangan Aplikasi Web (PAW) dengan menerapkan arsitektur komponen modular, client-side routing, manajemen state lokal maupun global, custom hooks, serta deployment ke Vercel.

Pengembang:
- Nama: Devi Aliyanti
- NIM: 124750029
- Program Studi: Teknik Informatika — UIN Sunan Gunung Djati Bandung
- GitHub: [github.com/devialiyanti](https://github.com/devialiyanti)
- Repository: [github.com/devialiyanti/movielist](https://github.com/devialiyanti/movielist)

---

## Fitur Utama

- Discover Movies: Menampilkan daftar film populer beserta poster, judul, dan skor rating.
- Pencarian Real-Time: Fitur pencarian judul film secara dinamis menggunakan kata kunci yang diketik pengguna.
- Detail Film: Menampilkan informasi lengkap tiap film (sinopsis, poster, tanggal rilis, rating, dan metadata pendukung) pada halaman khusus.
- Daftar Favorit (Favorites): Pengguna dapat menandai dan menghapus film favorit yang tersimpan secara persisten menggunakan `localStorage`.
- Single Page Application (SPA): Perpindahan antarhalaman berlangsung cepat tanpa memuat ulang seluruh halaman browser.

---

## Teknologi yang Digunakan

- Frontend Library: React (Vite)
- Routing: React Router DOM (`react-router-dom`)
- API Eksternal: The Movie Database (TMDB) API v3
- State & Storage: React Hooks (`useState`, `useEffect`, `useContext`) & Web `localStorage`
- Deployment: Vercel

---

## Penjelasan Teknis

### 1. Routing
Navigasi antarhalaman dikelola secara client-side menggunakan library `react-router-dom` sehingga transisi tampilan berjalan mulus layaknya aplikasi Single Page Application (SPA):
- `/` — Halaman utama (Home / Discover) untuk menjelajahi katalog film dan melakukan pencarian.
- `/movie/:id` — Halaman detail film yang memanfaatkan parameter rute dinamis `:id` untuk mengambil serta menampilkan detail spesifik dari film yang dipilih.
- `/favorites` — Halaman koleksi film yang telah ditandai sebagai favorit oleh pengguna.

Untuk mendukung proses deployment pada server produksi, proyek ini dilengkapi file konfigurasi `vercel.json` agar setiap permintaan URL langsung diarahkan ke `index.html` sehingga tidak terjadi galat 404 Not Found saat halaman di-refresh.

### 2. State Management
Pengelolaan state di dalam aplikasi dibagi menjadi dua cakupan sesuai kebutuhan aliran data:
- Local State (`useState` & `useEffect`): Diterapkan pada komponen dan halaman untuk menangani controlled input pada kolom pencarian, daftar hasil film yang dimuat dari API, status pemuatan data (loading state), serta penanganan pesan kesalahan (error state).
- Global State (React Context API): Dikelola melalui direktori `src/context/` untuk menyimpan daftar film favorit beserta fungsi penambahan dan penghapusan item favorit. Penggunaan Context API memungkinkan data favorit diakses langsung oleh berbagai komponen (seperti tombol favorit pada kartu film, halaman detail, dan halaman favorit) tanpa harus melakukan prop drilling berlapis.

### 3. Integrasi API
Seluruh komunikasi data dengan TMDB REST API v3 dipusatkan di dalam folder `src/services/` menggunakan `fetch`:
- Autentikasi Kredensial: API Key dibaca secara aman melalui variabel lingkungan Vite (`import.meta.env.VITE_TMDB_API_KEY`) yang disimpan pada file `.env` dan dikecualikan dari repositori Git melalui `.gitignore`.
- Pemisahan Endpoint: Fungsi pemanggilan API dipecah secara modular berdasarkan kebutuhan fitur, meliputi pengambilan daftar film populer (discover), pencarian film berdasarkan kueri kata kunci (search), serta pengambilan data detail film berdasarkan `movie_id`.

### 4. Custom Hooks
Logika aplikasi yang digunakan berulang kali (reusable logic) diekstraksi ke dalam folder `src/hooks/` agar kode pada lapisan antarmuka (UI) tetap bersih dan terpisah dari logika pemrosesan data:
- Data Fetching & Debounce Hook: Mengelola siklus pengambilan data dari TMDB API sekaligus menunda eksekusi permintaan pencarian selama pengguna masih mengetik (debouncing) untuk mencegah pemanggilan API yang berlebihan.
- Local Storage Sync Hook: Menyinkronkan data daftar film favorit ke penyimpanan lokal browser (`localStorage`) secara otomatis setiap kali terjadi perubahan, sehingga daftar favorit tetap tersimpan meskipun browser ditutup atau dimuat ulang.

### 5. Struktur Folder

```text
movielist/
├── public/                 # Aset statis publik (ikon, favicon)
├── src/
│   ├── components/         # Komponen UI reusable (Navbar, MovieCard, SearchBar, Loader)
│   ├── context/            # Penyedia Global State menggunakan React Context API
│   ├── hooks/              # Kumpulan Custom Hooks (fetching, debounce, localStorage)
│   ├── pages/              # Komponen tingkat halaman (Home, MovieDetail, Favorites)
│   ├── services/           # Konfigurasi base URL dan fungsi pemanggilan TMDB API
│   ├── App.jsx             # Konfigurasi utama rute dan pembungkus Context Provider
│   └── main.jsx            # Entry point aplikasi React ke DOM
├── .gitignore              # Daftar file/folder yang diabaikan Git (node_modules, .env)
├── index.html              # Template HTML utama
├── package.json            # Daftar dependensi dan skrip perintah proyek
├── vercel.json             # Konfigurasi rewrite routing SPA untuk Vercel
└── vite.config.js          # Konfigurasi bundler Vite
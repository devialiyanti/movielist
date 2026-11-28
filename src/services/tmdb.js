// Seluruh akses API dikumpulkan di file ini (separation of concerns)
const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_URL = 'https://image.tmdb.org/t/p/w500'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

async function request(path, params = {}) {
  if (!API_KEY) {
    throw new Error('API key belum diatur. Isi VITE_TMDB_API_KEY pada file .env.')
  }

  const url = new URL(BASE_URL + path)
  const query = { api_key: API_KEY, language: 'id-ID', ...params }
  Object.entries(query).forEach(([key, value]) => {
    if (value) url.searchParams.set(key, value)
  })

  const response = await fetch(url)
  if (!response.ok) throw new Error(`Gagal mengambil data (kode ${response.status}).`)
  return response.json()
}

// Pengurutan di sisi klien (dipakai untuk hasil pencarian)
function sortLocal(list, sort) {
  const [field, direction] = sort.split('.')
  const sorted = [...list].sort((a, b) => {
    if (field === 'title') return a.title.localeCompare(b.title)
    if (field === 'vote_average') return a.vote_average - b.vote_average
    if (field === 'release_date') return (a.release_date || '').localeCompare(b.release_date || '')
    return 0
  })
  return direction === 'desc' ? sorted.reverse() : sorted
}

export async function getGenres() {
  const data = await request('/genre/movie/list')
  return data.genres
}

export async function getMovies({ query, genre, sort, page }) {
  if (query) {
    // Endpoint pencarian tidak mendukung filter genre dan sort, jadi dilakukan manual
    const data = await request('/search/movie', { query, page })
    let results = data.results
    if (genre) results = results.filter((m) => m.genre_ids.includes(Number(genre)))
    if (sort !== 'popularity.desc') results = sortLocal(results, sort)
    return { ...data, results }
  }

  const sortBy = sort
    .replace('title', 'original_title')
    .replace('release_date', 'primary_release_date')
  return request('/discover/movie', {
    page,
    with_genres: genre,
    sort_by: sortBy,
    'vote_count.gte': sort.startsWith('vote_average') ? 200 : '',
  })
}

export function getMovieDetail(id) {
  return request(`/movie/${id}`)
}

export function getImage(path) {
  return path ? IMAGE_URL + path : null
}

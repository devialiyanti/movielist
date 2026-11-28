import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import { getGenres, getMovies } from '../services/tmdb.js'
import MovieGrid from '../components/MovieGrid.jsx'
import Pagination from '../components/Pagination.jsx'
import Message from '../components/Message.jsx'

const SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Terpopuler' },
  { value: 'title.asc', label: 'Nama (A–Z)' },
  { value: 'vote_average.desc', label: 'Rating tertinggi' },
  { value: 'release_date.desc', label: 'Tahun terbaru' },
]

export default function HomePage() {
  // URL state: kata kunci, genre, urutan, dan halaman disimpan pada URL
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const genre = params.get('genre') || ''
  const sort = params.get('sort') || 'popularity.desc'
  const page = Number(params.get('page')) || 1

  // Local state untuk isi kolom pencarian sebelum dikirim
  const [keyword, setKeyword] = useState(query)

  // Server state
  const genres = useFetch(getGenres, [])
  const movies = useFetch(() => getMovies({ query, genre, sort, page }), [query, genre, sort, page])

  function updateParams(changes) {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    if (!('page' in changes)) next.delete('page') // kembali ke halaman 1 saat filter berubah
    setParams(next)
  }

  function handleSearch(event) {
    event.preventDefault()
    updateParams({ q: keyword.trim() })
  }

  const results = movies.data?.results || []
  const totalPages = Math.min(movies.data?.total_pages || 0, 500) // batas halaman TMDB

  return (
    <section>
      <h1>Discover Movies</h1>

      <div className="toolbar">
        <form onSubmit={handleSearch} className="search">
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Cari judul film..."
          />
          <button className="btn btn--primary">Cari</button>
        </form>

        <select value={genre} onChange={(e) => updateParams({ genre: e.target.value })}>
          <option value="">Semua genre</option>
          {(genres.data || []).map((g) => (
            <option key={g.id} value={g.id}>{g.name}</option>
          ))}
        </select>

        <select value={sort} onChange={(e) => updateParams({ sort: e.target.value })}>
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {movies.loading && <Message type="loading" text="Memuat daftar film..." />}
      {movies.error && <Message type="error" text={movies.error} />}
      {!movies.loading && !movies.error && results.length === 0 && (
        <Message type="empty" text="Film tidak ditemukan. Coba kata kunci atau genre lain." />
      )}

      {!movies.loading && !movies.error && results.length > 0 && (
        <>
          <MovieGrid movies={results} />
          <Pagination
            page={page}
            totalPages={totalPages}
            onChange={(value) => {
              updateParams({ page: value > 1 ? String(value) : '' })
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        </>
      )}
    </section>
  )
}

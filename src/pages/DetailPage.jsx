import { useNavigate, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { getImage, getMovieDetail } from '../services/tmdb.js'
import { useFavorites } from '../context/FavoritesContext.jsx'
import Message from '../components/Message.jsx'
import NoteForm from '../components/NoteForm.jsx'

export default function DetailPage() {
  // Dynamic route: id diambil dari URL /movie/:id
  const { id } = useParams()
  const navigate = useNavigate()
  const { isFavorite, toggleFavorite } = useFavorites()
  const { data: movie, loading, error } = useFetch(() => getMovieDetail(id), [id])
  const [notes, setNotes] = useLocalStorage(`movielist-notes-${id}`, [])

  if (loading) return <Message type="loading" text="Memuat detail film..." />
  if (error) return <Message type="error" text={error} />

  const poster = getImage(movie.poster_path)
  const favorite = isFavorite(movie.id)

  function addNote(note) {
    setNotes([{ id: Date.now(), date: new Date().toLocaleDateString('id-ID'), ...note }, ...notes])
  }

  return (
    <article>
      <button className="back" onClick={() => navigate(-1)}>← Kembali</button>

      <div className="detail">
        {poster ? <img src={poster} alt={movie.title} /> : <div className="card__empty">Tidak ada poster</div>}
        <div>
          <h1>{movie.title} <small>({movie.release_date?.slice(0, 4) || '—'})</small></h1>
          {movie.tagline && <p className="tagline">“{movie.tagline}”</p>}
          <p>{movie.genres.map((g) => g.name).join(', ')}</p>
          <p>★ {movie.vote_average?.toFixed(1)} · {movie.runtime || '—'} menit</p>
          <h3>Sinopsis</h3>
          <p>{movie.overview || 'Sinopsis belum tersedia.'}</p>
          <button className="btn btn--primary" onClick={() => toggleFavorite(movie)}>
            {favorite ? '♥ Hapus dari favorit' : '♡ Tambah ke favorit'}
          </button>
        </div>
      </div>

      <h2>Catatan Pribadi ({notes.length})</h2>
      <div className="notes">
        <NoteForm onSubmit={addNote} />
        <div>
          {notes.length === 0 && <Message type="empty" text="Belum ada catatan untuk film ini." />}
          {notes.map((note) => (
            <div key={note.id} className="note">
              <strong>{note.name}</strong> <small>{note.date}</small>
              <p>{note.text}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

import { Link } from 'react-router-dom'
import { getImage } from '../services/tmdb.js'
import { useFavorites } from '../context/FavoritesContext.jsx'

export default function MovieCard({ movie }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(movie.id)
  const poster = getImage(movie.poster_path)

  return (
    <article className="card">
      <Link to={`/movie/${movie.id}`}>
        {poster ? (
          <img src={poster} alt={movie.title} loading="lazy" />
        ) : (
          <div className="card__empty">Tidak ada poster</div>
        )}
      </Link>
      <div className="card__body">
        <div>
          <h3>{movie.title}</h3>
          <p>
            {movie.release_date?.slice(0, 4) || '—'} · ★ {movie.vote_average?.toFixed(1) || 'N/A'}
          </p>
        </div>
        <button
          className={favorite ? 'fav fav--on' : 'fav'}
          onClick={() => toggleFavorite(movie)}
          aria-label={favorite ? 'Hapus dari favorit' : 'Tambah ke favorit'}
        >
          {favorite ? '♥' : '♡'}
        </button>
      </div>
    </article>
  )
}

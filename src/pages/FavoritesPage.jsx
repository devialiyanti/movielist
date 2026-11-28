import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'
import MovieGrid from '../components/MovieGrid.jsx'
import Message from '../components/Message.jsx'

export default function FavoritesPage() {
  const { favorites } = useFavorites()

  return (
    <section>
      <h1>Film Favorit</h1>
      {favorites.length === 0 ? (
        <>
          <Message type="empty" text="Belum ada film favorit." />
          <p className="center"><Link to="/" className="btn btn--primary">Jelajahi film</Link></p>
        </>
      ) : (
        <MovieGrid movies={favorites} />
      )}
    </section>
  )
}

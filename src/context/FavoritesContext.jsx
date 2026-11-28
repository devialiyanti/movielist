import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

const FavoritesContext = createContext(null)

// Global state: daftar film favorit
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('movielist-favorites', [])

  const isFavorite = (id) => favorites.some((movie) => movie.id === id)

  const toggleFavorite = (movie) => {
    if (isFavorite(movie.id)) {
      setFavorites(favorites.filter((item) => item.id !== movie.id))
    } else {
      const { id, title, poster_path, release_date, vote_average } = movie
      setFavorites([...favorites, { id, title, poster_path, release_date, vote_average }])
    }
  }

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}

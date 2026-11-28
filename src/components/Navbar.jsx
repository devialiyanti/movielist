import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'

export default function Navbar() {
  // Local state: membuka/menutup menu pada tampilan ponsel
  const [open, setOpen] = useState(false)
  const { favorites } = useFavorites()

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="brand">Movie<span>List</span></Link>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? '✕' : '☰'}
        </button>
        <nav className={`nav ${open ? 'nav--open' : ''}`} onClick={() => setOpen(false)}>
          <NavLink to="/" end>Beranda</NavLink>
          <NavLink to="/favorites">Favorit ({favorites.length})</NavLink>
        </nav>
      </div>
    </header>
  )
}

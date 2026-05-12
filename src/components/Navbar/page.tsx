import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/contact', label: 'Contact' },
    { path: '/cart', label: '🛒 Cart' },
    { path: '/register', label: 'Register' },
  ]

  return (
    <nav className="flex justify-between items-center py-4 px-6 md:px-12 bg-zinc-950 text-zinc-100 shadow-md sticky top-0 z-50 border-b border-zinc-800">
      <Link to="/" className="text-2xl font-extrabold text-yellow-500 tracking-wider flex items-center gap-2">
        <span>럭셔리 Sports Club</span>
      </Link>
      <button 
        className="md:hidden text-2xl text-yellow-500 focus:outline-none" 
        onClick={() => setMenuOpen(prev => !prev)}
      >
        {menuOpen ? '✕' : '☰'}
      </button>
      <ul className={`md:flex items-center gap-6 ${menuOpen ? 'flex flex-col absolute top-full left-0 w-full bg-zinc-950 py-6 px-6 shadow-xl border-b border-zinc-800' : 'hidden'}`}>
        {navLinks.map(link => (
          <li key={link.path} className="w-full md:w-auto text-center md:text-left my-2 md:my-0">
            <Link
              to={link.path}
              className={`text-sm uppercase tracking-wide transition-colors ${location.pathname === link.path ? 'text-yellow-500 font-bold' : 'hover:text-yellow-400 text-zinc-300'}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          </li>
        ))}
        <li className="w-full md:w-auto text-center mt-4 md:mt-0">
          <Link
            to="/login"
            className="inline-block px-6 py-2 bg-yellow-600 hover:bg-yellow-500 text-zinc-950 font-semibold rounded-sm transition-colors uppercase tracking-widest text-sm"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar


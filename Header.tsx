import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { GraduationCap, Menu, X } from 'lucide-react'
import type { User } from '../types'
import { getCurrentUser, logout } from '../auth'
import Button from './Button'

export default function Header() {
  const [user, setUser] = useState<User | null>(null)
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const location = useLocation()
  const navigate = useNavigate()

  // при каждой смене страницы перечитываем пользователя и закрываем меню
  useEffect(() => {
    setUser(getCurrentUser())
    setMenuOpen(false)
  }, [location.pathname])

  function handleLogout() {
    logout()
    setUser(null)
    navigate('/')
  }

  const linkClass = 'px-3 py-2 rounded-md hover:bg-slate-100 transition-colors'

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-teal-800">
          <GraduationCap size={24} />
          Учебный центр
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          <Link to="/" className={linkClass}>Курсы</Link>
          {user ? (
            <>
              <Link to="/dashboard" className={linkClass}>{user.name}</Link>
              <Button variant="outline" onClick={handleLogout}>Выйти</Button>
            </>
          ) : (
            <>
              <Link to="/register" className={linkClass}>Регистрация</Link>
              <Link to="/login">
                <Button>Войти</Button>
              </Link>
            </>
          )}
        </nav>

        <button
          className="md:hidden p-2 rounded-md hover:bg-slate-100"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Открыть меню"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1">
          <Link to="/" className={linkClass}>Курсы</Link>
          {user ? (
            <>
              <Link to="/dashboard" className={linkClass}>{user.name}</Link>
              <button onClick={handleLogout} className={`${linkClass} text-left`}>Выйти</button>
            </>
          ) : (
            <>
              <Link to="/register" className={linkClass}>Регистрация</Link>
              <Link to="/login" className={linkClass}>Войти</Link>
            </>
          )}
        </nav>
      )}
    </header>
  )
}

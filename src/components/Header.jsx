import { Link, NavLink } from 'react-router-dom'
import './Header.css'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/courses', label: 'Courses' },
  { to: '/login', label: 'Login' },
  { to: '/dashboard', label: 'Dashboard' },
]

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__brand">
          <span className="header__logo">⚡</span>
          <span className="header__title">SkillForge Academy</span>
        </Link>

        <nav className="header__nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `header__link ${isActive ? 'header__link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
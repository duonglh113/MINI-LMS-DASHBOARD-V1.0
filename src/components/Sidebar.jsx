import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const sidebarLinks = [
  { to: '/dashboard', label: 'Overview', icon: '📊' },
  { to: '/dashboard/my-courses', label: 'My Courses', icon: '📚' },
  { to: '/dashboard/favorites', label: 'Favorites', icon: '💜' },
  { to: '/dashboard/profile', label: 'Profile', icon: '👤' },
  { to: '/dashboard/settings', label: 'Settings', icon: '⚙️' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__header">
        <span className="sidebar__logo">⚡</span>
        <span className="sidebar__title">SkillForge</span>
      </div>
      <nav className="sidebar__nav">
        {sidebarLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/dashboard'}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
            }
          >
            <span className="sidebar__icon">{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
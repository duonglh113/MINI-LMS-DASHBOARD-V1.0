import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import './MainLayout.css'

export default function MainLayout() {
  return (
    <div className="main-layout">
      <Header />
      <main className="main-layout__content">
        <Outlet />
      </main>
      <footer className="main-layout__footer">
        <p>© {new Date().getFullYear()} SkillForge Academy. All rights reserved.</p>
      </footer>
    </div>
  )
}
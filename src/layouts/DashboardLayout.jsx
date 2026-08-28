import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import './DashboardLayout.css'

export default function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-layout__main">
        <div className="dashboard-layout__header">
          <h1 className="dashboard-layout__heading">Dashboard</h1>
        </div>
        <div className="dashboard-layout__content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
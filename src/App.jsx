import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import MainLayout from './layouts/MainLayout'
import DashboardLayout from './layouts/DashboardLayout'
import HomePage from './pages/public/HomePage'
import CoursesPage from './pages/public/CoursesPage'
import CourseDetail from './pages/public/CourseDetail'
import LoginPage from './pages/public/LoginPage'
import DashboardHome from './pages/dashboard/DashboardHome'
import MyCourses from './pages/dashboard/MyCourses'
import Profile from './pages/dashboard/Profile'
import Settings from './pages/dashboard/Settings'
import NotFoundPage from './pages/NotFoundPage'
import PrivateRoute from './components/PrivateRoute'
import './App.css'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public routes with MainLayout */}
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="courses/:id" element={<CourseDetail />} />
          <Route path="login" element={<LoginPage />} />
        </Route>

        {/* Dashboard routes — protected by PrivateRoute */}
        <Route element={<PrivateRoute />}>
          <Route path="dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="my-courses" element={<MyCourses />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  )
}
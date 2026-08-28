import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectAllCourses,
  selectCoursesLoading,
  fetchCourses,
} from '../../store/coursesSlice'
import './DashboardHome.css'

const getStats = (courseCount) => [
  { label: 'Enrolled Courses', value: 6, icon: '📚' },
  { label: 'Completed', value: 3, icon: '✅' },
  { label: 'Certificates', value: 3, icon: '🎓' },
  { label: 'Available Courses', value: courseCount, icon: '📖' },
]

const recentActivity = [
  { action: 'Completed "React & Modern Frontend"', date: '2 days ago' },
  { action: 'Started "Cloud Architecture with AWS"', date: '5 days ago' },
  { action: 'Earned certificate for "Python for Data Science"', date: '1 week ago' },
  { action: 'Submitted project "DevOps Pipeline"', date: '2 weeks ago' },
]

export default function DashboardHome() {
  const dispatch = useDispatch()
  const courses = useSelector(selectAllCourses)
  const loading = useSelector(selectCoursesLoading)
  const { user } = useSelector((state) => state.auth)
  const displayName = user?.email?.split('@')[0] || 'there'

  useEffect(() => {
    if (courses.length === 0 && !loading) {
      dispatch(fetchCourses())
    }
  }, [dispatch, courses.length, loading])

  const stats = getStats(courses.length)

  return (
    <div className="dashboard-home">
      <div className="dashboard-home__greeting">
        <h2>Welcome back, {displayName}! 👋</h2>
        <p>Continue your learning journey</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <span className="stat-card__icon">{stat.icon}</span>
            <span className="stat-card__value">
              {loading && stat.label === 'Available Courses' ? '...' : stat.value}
            </span>
            <span className="stat-card__label">{stat.label}</span>
          </div>
        ))}
      </div>

      <section className="activity-section">
        <h3 className="activity-section__title">Recent Activity</h3>
        <div className="activity-list">
          {recentActivity.map((item, i) => (
            <div key={i} className="activity-item">
              <span className="activity-item__dot" />
              <div className="activity-item__content">
                <p>{item.action}</p>
                <span className="activity-item__date">{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
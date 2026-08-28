import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectAllCourses,
  selectCoursesLoading,
  fetchCourses,
} from '../../store/coursesSlice'
import CourseCard from '../../components/course/CourseCard'
import './HomePage.css'

const featuredIndices = [0, 1, 2, 3] // first 4 courses

export default function HomePage() {
  const dispatch = useDispatch()
  const courses = useSelector(selectAllCourses)
  const loading = useSelector(selectCoursesLoading)

  useEffect(() => {
    if (courses.length === 0 && !loading) {
      dispatch(fetchCourses())
    }
  }, [dispatch, courses.length, loading])

  const featured = courses.filter((_, i) => featuredIndices.includes(i))

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero-section">
        <div className="hero-section__badge">🚀 Launch Your Tech Career</div>
        <h1 className="hero-section__title">
          Master Modern <span className="hero-section__highlight">Technology</span> Skills
        </h1>
        <p className="hero-section__desc">
          SkillForge Academy provides hands-on courses in Programming, Cloud, AI, and DevOps.
          Learn from industry experts and build real-world projects.
        </p>
        <div className="hero-section__actions">
          <Link to="/courses" className="btn btn--primary">Explore Courses</Link>
          <Link to="/login" className="btn btn--outline">Get Started Free</Link>
        </div>
        <div className="hero-section__stats">
          <div className="stat">
            <span className="stat__value">50+</span>
            <span className="stat__label">Courses</span>
          </div>
          <div className="stat">
            <span className="stat__value">12K+</span>
            <span className="stat__label">Learners</span>
          </div>
          <div className="stat">
            <span className="stat__value">4.8★</span>
            <span className="stat__label">Avg Rating</span>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="featured-section">
        <h2 className="featured-section__title">Popular Courses</h2>
        {loading ? (
          <div className="featured-section__loading">
            <div className="spinner" />
          </div>
        ) : (
          <div className="home__grid">
            {featured.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
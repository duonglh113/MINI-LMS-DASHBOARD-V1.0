import { Link } from 'react-router-dom'
import './HomePage.css'

const featuredCourses = [
  { title: 'Full-Stack Web Development', category: 'Programming', students: 1240, rating: 4.8 },
  { title: 'Cloud Architecture with AWS', category: 'Cloud', students: 890, rating: 4.7 },
  { title: 'AI & Machine Learning Fundamentals', category: 'AI', students: 1560, rating: 4.9 },
  { title: 'DevOps & CI/CD Pipeline Mastery', category: 'DevOps', students: 720, rating: 4.6 },
]

export default function HomePage() {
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
        <div className="course-grid">
          {featuredCourses.map((course) => (
            <div key={course.title} className="course-card">
              <div className="course-card__badge">{course.category}</div>
              <h3 className="course-card__title">{course.title}</h3>
              <div className="course-card__meta">
                <span>👥 {course.students.toLocaleString()}</span>
                <span>⭐ {course.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
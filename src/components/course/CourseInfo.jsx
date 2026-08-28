import { Link } from 'react-router-dom'
import './CourseInfo.css'

export default function CourseInfo({ course }) {
  const { title, category, instructor, students, rating, level, duration, lessons, description, thumbnail, topics } = course

  return (
    <div className="course-info">
      <Link to="/courses" className="course-info__back-link">
        ← Back to Courses
      </Link>

      <div className="course-info__hero">
        <div className="course-info__thumb">{thumbnail}</div>
        <div className="course-info__meta">
          <div className="course-info__tags">
            <span className="course-info__badge">{category}</span>
            <span className="course-info__level">{level}</span>
          </div>
          <h1 className="course-info__title">{title}</h1>
          <p className="course-info__instructor">
            Instructor: <strong>{instructor}</strong>
          </p>
          <div className="course-info__stats">
            <span>👥 {students.toLocaleString()} students</span>
            <span>⭐ {rating}</span>
            <span>📅 {duration}</span>
            <span>📖 {lessons} lessons</span>
          </div>
        </div>
      </div>

      <div className="course-info__content">
        <section className="course-info__section">
          <h2>About This Course</h2>
          <p>{description}</p>
        </section>

        <section className="course-info__section">
          <h2>What You Will Learn</h2>
          <div className="course-info__topics">
            {topics.map((topic) => (
              <span key={topic} className="course-info__topic">
                ✓ {topic}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
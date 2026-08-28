import { useParams, Link } from 'react-router-dom'
import courses from '../../data/courses'
import './CourseDetail.css'

export default function CourseDetail() {
  const { id } = useParams()
  const course = courses.find((c) => c.id === Number(id))

  if (!course) {
    return (
      <div className="course-detail course-detail--not-found">
        <h2>Course not found</h2>
        <p>The course you are looking for does not exist.</p>
        <Link to="/courses" className="course-detail__back-link">← Back to Courses</Link>
      </div>
    )
  }

  const { title, category, instructor, students, rating, level, duration, lessons, description, thumbnail, topics } = course

  return (
    <div className="course-detail">
      <Link to="/courses" className="course-detail__back-link">← Back to Courses</Link>

      <div className="course-detail__hero">
        <div className="course-detail__thumb">{thumbnail}</div>
        <div className="course-detail__info">
          <div className="course-detail__tags">
            <span className="course-detail__badge">{category}</span>
            <span className="course-detail__level">{level}</span>
          </div>
          <h1 className="course-detail__title">{title}</h1>
          <p className="course-detail__instructor">Instructor: <strong>{instructor}</strong></p>
          <div className="course-detail__stats">
            <span>👥 {students.toLocaleString()} students</span>
            <span>⭐ {rating}</span>
            <span>📅 {duration}</span>
            <span>📖 {lessons} lessons</span>
          </div>
        </div>
      </div>

      <div className="course-detail__content">
        <section className="course-detail__section">
          <h2>About This Course</h2>
          <p>{description}</p>
        </section>

        <section className="course-detail__section">
          <h2>What You Will Learn</h2>
          <div className="course-detail__topics">
            {topics.map((topic) => (
              <span key={topic} className="course-detail__topic">✓ {topic}</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
import { Link } from 'react-router-dom'
import './CourseCard.css'

export default function CourseCard({ course }) {
  const { id, title, category, instructor, students, rating, level, duration, thumbnail } = course

  return (
    <Link to={`/courses/${id}`} className="course-card">
      <div className="course-card__thumb">{thumbnail}</div>
      <div className="course-card__body">
        <div className="course-card__top">
          <span className="course-card__badge">{category}</span>
          <span className="course-card__level">{level}</span>
        </div>
        <h3 className="course-card__title">{title}</h3>
        <p className="course-card__instructor">👨‍🏫 {instructor}</p>
        <div className="course-card__meta">
          <span>👥 {students.toLocaleString()}</span>
          <span>⭐ {rating}</span>
          <span>📅 {duration}</span>
        </div>
      </div>
    </Link>
  )
}
import { Link } from 'react-router-dom'
import './CourseCard.css'

export default function CourseCard({
  course,
  variant = 'public',
  progress,
  completed,
  status,
  isFavorite = false,
  onToggleFavorite,
}) {
  const { id, title, category, instructor, students, rating, level, duration, thumbnail } = course
  const isDashboard = variant === 'dashboard'

  const handleFavoriteClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    onToggleFavorite?.(id)
  }

  return (
    <Link
      to={`/courses/${id}`}
      className={`course-card ${isDashboard ? 'course-card--dashboard' : ''}`}
    >
      <div className="course-card__thumb">
        {thumbnail}
        {!isDashboard && onToggleFavorite && (
          <button
            type="button"
            className={`course-card__favorite ${isFavorite ? 'course-card__favorite--active' : ''}`}
            onClick={handleFavoriteClick}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        )}
      </div>
      <div className="course-card__body">
        {!isDashboard && (
          <div className="course-card__top">
            <span className="course-card__badge">{category}</span>
            <span className="course-card__level">{level}</span>
          </div>
        )}
        <h3 className="course-card__title">{title}</h3>
        <p className="course-card__instructor">👨‍🏫 {instructor}</p>
        <div className="course-card__meta">
          <span>👥 {students.toLocaleString()}</span>
          <span>⭐ {rating}</span>
          <span>📅 {duration}</span>
        </div>
        {isDashboard && progress !== undefined && (
          <div className="course-card__progress">
            <div className="course-card__progress-bar">
              <div
                className={`course-card__progress-fill ${completed ? 'course-card__progress-fill--done' : ''}`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="course-card__percent">{progress}%</span>
          </div>
        )}
        {isDashboard && status && (
          <span className={`course-card__status ${completed ? 'course-card__status--done' : ''}`}>
            {status}
          </span>
        )}
      </div>
    </Link>
  )
}
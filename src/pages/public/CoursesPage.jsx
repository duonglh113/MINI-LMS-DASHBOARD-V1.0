import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectAllCourses,
  selectCoursesLoading,
  selectCoursesError,
  selectIsFavorite,
  fetchCourses,
  clearError,
  toggleFavorite,
} from '../../store/coursesSlice'
import CourseCard from '../../components/course/CourseCard'
import './CoursesPage.css'

export default function CoursesPage() {
  const dispatch = useDispatch()
  const courses = useSelector(selectAllCourses)
  const loading = useSelector(selectCoursesLoading)
  const error = useSelector(selectCoursesError)

  useEffect(() => {
    if (courses.length === 0) {
      dispatch(fetchCourses())
    }
  }, [dispatch, courses.length])

  const handleRetry = () => {
    dispatch(clearError())
    dispatch(fetchCourses())
  }

  const FavoriteCourseCard = ({ course }) => {
    const isFavorite = useSelector(selectIsFavorite(course.id))
    return (
      <CourseCard
        course={course}
        isFavorite={isFavorite}
        onToggleFavorite={(id) => dispatch(toggleFavorite(id))}
      />
    )
  }

  return (
    <div className="courses">
      <section className="courses__header">
        <h1 className="courses__title">All Courses</h1>
        <p className="courses__desc">
          {loading
            ? 'Loading courses...'
            : `Choose from ${courses.length}+ courses across Programming, Cloud, AI, and DevOps.`}
        </p>
      </section>

      {loading && (
        <div className="courses__state">
          <div className="spinner" />
          <p className="courses__state-text">Fetching courses...</p>
        </div>
      )}

      {error && (
        <div className="courses__state courses__state--error">
          <p className="courses__state-icon">⚠️</p>
          <p className="courses__state-text">{error}</p>
          <button className="courses__retry-btn" onClick={handleRetry}>
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && courses.length === 0 && (
        <div className="courses__state courses__state--empty">
          <p className="courses__state-icon">📭</p>
          <p className="courses__state-text">No courses available right now.</p>
        </div>
      )}

      {!loading && !error && courses.length > 0 && (
        <div className="courses__grid">
          {courses.map((course) => (
            <FavoriteCourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  )
}
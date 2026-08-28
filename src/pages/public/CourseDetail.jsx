import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectCourseById,
  selectCoursesLoading,
  selectCoursesError,
  fetchCourses,
  clearError,
} from '../../store/coursesSlice'
import CourseInfo from '../../components/course/CourseInfo'
import './CourseDetail.css'

export default function CourseDetail() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const course = useSelector(selectCourseById(id))
  const loading = useSelector(selectCoursesLoading)
  const error = useSelector(selectCoursesError)

  useEffect(() => {
    if (!course && !loading && !error) {
      dispatch(fetchCourses())
    }
  }, [dispatch, course, loading, error])

  // Loading state
  if (loading) {
    return (
      <div className="course-detail__state">
        <div className="spinner" />
        <p className="course-detail__state-text">Loading course details...</p>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="course-detail__state course-detail__state--error">
        <p className="course-detail__state-icon">⚠️</p>
        <p className="course-detail__state-text">{error}</p>
        <Link to="/courses" className="course-detail__back-link">
          ← Back to Courses
        </Link>
      </div>
    )
  }

  // Not found
  if (!course) {
    return (
      <div className="course-detail__not-found">
        <h2>Course not found</h2>
        <p>The course you are looking for does not exist.</p>
        <Link to="/courses" className="course-detail__back-link">
          ← Back to Courses
        </Link>
      </div>
    )
  }

  return <CourseInfo course={course} />
}
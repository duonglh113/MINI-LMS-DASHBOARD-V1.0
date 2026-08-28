import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectCourseById,
  selectCoursesLoading,
  selectCoursesError,
  selectAllCourses,
  fetchCourses,
  clearError,
} from '../../store/coursesSlice'
import CourseInfo from '../../components/course/CourseInfo'
import './CourseDetail.css'

export default function CourseDetail() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const course = useSelector(selectCourseById(id))
  const courses = useSelector(selectAllCourses)
  const loading = useSelector(selectCoursesLoading)
  const error = useSelector(selectCoursesError)

  // Only fetch if courses array is empty (not data yet)
  useEffect(() => {
    if (courses.length === 0 && !loading && !error) {
      dispatch(fetchCourses())
    }
  }, [dispatch, courses.length, loading, error])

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
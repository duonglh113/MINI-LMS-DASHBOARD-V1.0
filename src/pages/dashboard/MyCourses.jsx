import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectEnrolledCourses,
  selectCoursesLoading,
  fetchCourses,
} from '../../store/coursesSlice'
import CourseCard from '../../components/course/CourseCard'
import './MyCourses.css'

export default function MyCourses() {
  const dispatch = useDispatch()
  const list = useSelector(selectEnrolledCourses)
  const loading = useSelector(selectCoursesLoading)

  useEffect(() => {
    if (list.length === 0 && !loading) {
      dispatch(fetchCourses())
    }
  }, [dispatch, list.length, loading])

  if (loading) {
    return (
      <div className="my-courses">
        <h2 className="my-courses__title">My Courses</h2>
        <div className="my-courses__state">
          <div className="spinner" />
          <p className="my-courses__state-text">Loading your courses...</p>
        </div>
      </div>
    )
  }

  if (list.length === 0) {
    return (
      <div className="my-courses">
        <h2 className="my-courses__title">My Courses</h2>
        <div className="my-courses__state my-courses__state--empty">
          <p className="my-courses__state-icon">📭</p>
          <p className="my-courses__state-text">You haven&apos;t enrolled in any courses yet.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="my-courses">
      <h2 className="my-courses__title">My Courses</h2>

      <div className="my-courses__list">
        {list.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            variant="dashboard"
            progress={course.progress}
            completed={course.completed}
            status={
              course.completed
                ? '✅ Completed'
                : `Next: ${course.nextLesson}`
            }
          />
        ))}
      </div>
    </div>
  )
}
import { useParams, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCourseById } from '../../store/coursesSlice'
import CourseInfo from '../../components/course/CourseInfo'
import './CourseDetail.css'

export default function CourseDetail() {
  const { id } = useParams()
  const course = useSelector(selectCourseById(id))

  if (!course) {
    return (
      <div className="course-detail__not-found">
        <h2>Course not found</h2>
        <p>The course you are looking for does not exist.</p>
        <Link to="/courses" className="course-detail__back-link">← Back to Courses</Link>
      </div>
    )
  }

  return <CourseInfo course={course} />
}
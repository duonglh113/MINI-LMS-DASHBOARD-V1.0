import { useSelector } from 'react-redux'
import { selectEnrolledCourses } from '../../store/coursesSlice'
import CourseCard from '../../components/course/CourseCard'
import './MyCourses.css'

export default function MyCourses() {
  const list = useSelector(selectEnrolledCourses)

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
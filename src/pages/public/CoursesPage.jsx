import { useSelector } from 'react-redux'
import { selectAllCourses } from '../../store/coursesSlice'
import CourseCard from '../../components/course/CourseCard'
import './CoursesPage.css'

export default function CoursesPage() {
  const courses = useSelector(selectAllCourses)

  return (
    <div className="courses">
      <section className="courses__header">
        <h1 className="courses__title">All Courses</h1>
        <p className="courses__desc">
          Choose from {courses.length}+ courses across Programming, Cloud, AI, and DevOps.
        </p>
      </section>

      <div className="courses__grid">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  )
}
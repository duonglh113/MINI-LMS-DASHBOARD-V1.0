import courses from '../../data/courses'
import CourseCard from '../../components/course/CourseCard'
import './MyCourses.css'

const enrolledCourses = [
  { id: 1, progress: 75, nextLesson: 'Building REST APIs' },
  { id: 5, progress: 20, nextLesson: 'Advanced Hooks Pattern' },
  { id: 3, progress: 100, completed: true },
  { id: 7, progress: 100, completed: true },
]

export default function MyCourses() {
  const list = enrolledCourses.map((enrolled) => {
    const course = courses.find((c) => c.id === enrolled.id)
    return { ...course, ...enrolled }
  })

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
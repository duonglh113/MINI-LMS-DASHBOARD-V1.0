import courses from '../../data/courses'
import { Link } from 'react-router-dom'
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
          <Link
            to={`/courses/${course.id}`}
            key={course.id}
            className="my-courses__card"
          >
            <div className="my-courses__card-info">
              <span className="my-courses__card-thumb">{course.thumbnail}</span>
              <div>
                <h3>{course.title}</h3>
                <p className="my-courses__instructor">👨‍🏫 {course.instructor}</p>
                {course.completed ? (
                  <span className="my-courses__status my-courses__status--done">
                    ✅ Completed
                  </span>
                ) : (
                  <p className="my-courses__next">Next: {course.nextLesson}</p>
                )}
              </div>
            </div>
            <div className="my-courses__progress">
              <div className="progress-bar">
                <div
                  className={`progress-bar__fill ${course.completed ? 'progress-bar__fill--done' : ''}`}
                  style={{ width: `${course.progress}%` }}
                />
              </div>
              <span className="my-courses__percent">{course.progress}%</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
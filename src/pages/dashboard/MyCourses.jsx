import './MyCourses.css'

const enrolledCourses = [
  { title: 'Full-Stack Web Development', progress: 75, instructor: 'Sarah Chen', nextLesson: 'Building REST APIs' },
  { title: 'Cloud Architecture with AWS', progress: 20, instructor: 'Mike Johnson', nextLesson: 'VPC & Networking' },
  { title: 'React & Modern Frontend', progress: 100, instructor: 'Emma Wilson', completed: true },
  { title: 'Python for Data Science', progress: 100, instructor: 'Dr. Lisa Park', completed: true },
]

export default function MyCourses() {
  return (
    <div className="my-courses">
      <h2 className="my-courses__title">My Courses</h2>

      <div className="my-courses__list">
        {enrolledCourses.map((course) => (
          <div key={course.title} className="my-courses__card">
            <div className="my-courses__card-info">
              <h3>{course.title}</h3>
              <p className="my-courses__instructor">👨‍🏫 {course.instructor}</p>
              {course.completed ? (
                <span className="my-courses__status my-courses__status--done">✅ Completed</span>
              ) : (
                <p className="my-courses__next">Next: {course.nextLesson}</p>
              )}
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
          </div>
        ))}
      </div>
    </div>
  )
}
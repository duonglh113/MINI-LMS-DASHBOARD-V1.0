import './CoursesPage.css'

const courses = [
  { id: 1, title: 'Full-Stack Web Development', category: 'Programming', instructor: 'Sarah Chen', students: 1240, rating: 4.8, level: 'Intermediate' },
  { id: 2, title: 'Cloud Architecture with AWS', category: 'Cloud', instructor: 'Mike Johnson', students: 890, rating: 4.7, level: 'Advanced' },
  { id: 3, title: 'AI & Machine Learning Fundamentals', category: 'AI', instructor: 'Dr. Lisa Park', students: 1560, rating: 4.9, level: 'Beginner' },
  { id: 4, title: 'DevOps & CI/CD Pipeline Mastery', category: 'DevOps', instructor: 'Alex Rivera', students: 720, rating: 4.6, level: 'Advanced' },
  { id: 5, title: 'React & Modern Frontend', category: 'Programming', instructor: 'Emma Wilson', students: 980, rating: 4.8, level: 'Intermediate' },
  { id: 6, title: 'Docker & Kubernetes', category: 'DevOps', instructor: 'James Kim', students: 640, rating: 4.5, level: 'Intermediate' },
  { id: 7, title: 'Python for Data Science', category: 'AI', instructor: 'Dr. Lisa Park', students: 1120, rating: 4.7, level: 'Beginner' },
  { id: 8, title: 'Google Cloud Platform', category: 'Cloud', instructor: 'Mike Johnson', students: 540, rating: 4.4, level: 'Advanced' },
]

export default function CoursesPage() {
  return (
    <div className="courses">
      <section className="courses__header">
        <h1 className="courses__title">All Courses</h1>
        <p className="courses__desc">Choose from 50+ courses across Programming, Cloud, AI, and DevOps.</p>
      </section>

      <div className="courses__grid">
        {courses.map((course) => (
          <div key={course.id} className="courses__card">
            <div className="courses__card-top">
              <span className="courses__badge">{course.category}</span>
              <span className="courses__level">{course.level}</span>
            </div>
            <h3 className="courses__card-title">{course.title}</h3>
            <p className="courses__instructor">👨‍🏫 {course.instructor}</p>
            <div className="courses__card-meta">
              <span>👥 {course.students.toLocaleString()}</span>
              <span>⭐ {course.rating}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectFavoriteCourses,
  selectFavoriteIds,
  selectCoursesLoading,
  fetchCourses,
  toggleFavorite,
} from '../../store/coursesSlice'
import CourseCard from '../../components/course/CourseCard'
import './FavoritesPage.css'

export default function FavoritesPage() {
  const dispatch = useDispatch()
  const courses = useSelector(selectFavoriteCourses)
  const favoriteIds = useSelector(selectFavoriteIds)
  const allCourses = useSelector((state) => state.courses.items)
  const loading = useSelector(selectCoursesLoading)

  useEffect(() => {
    if (allCourses.length === 0) {
      dispatch(fetchCourses())
    }
  }, [dispatch, allCourses.length])

  const handleToggleFavorite = (courseId) => {
    dispatch(toggleFavorite(courseId))
  }

  if (loading) {
    return (
      <div className="favorites">
        <h2 className="favorites__title">My Favorites</h2>
        <div className="favorites__state">
          <div className="spinner" />
          <p className="favorites__state-text">Loading your favorites...</p>
        </div>
      </div>
    )
  }

  if (favoriteIds.length === 0) {
    return (
      <div className="favorites">
        <h2 className="favorites__title">My Favorites</h2>
        <div className="favorites__state favorites__state--empty">
          <p className="favorites__state-icon">💜</p>
          <p className="favorites__state-text">
            You haven&apos;t added any favorite courses yet.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="favorites">
      <h2 className="favorites__title">My Favorites</h2>
      <p className="favorites__count">{courses.length} course(s)</p>
      <div className="favorites__grid">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            isFavorite={true}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </div>
    </div>
  )
}

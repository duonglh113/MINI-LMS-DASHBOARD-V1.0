import { createSlice } from '@reduxjs/toolkit'
import coursesData from '../data/courses'

const initialState = {
  items: coursesData,
  enrolledIds: [1, 5, 3, 7],
  enrollment: {
    1: { progress: 75, nextLesson: 'Building REST APIs' },
    5: { progress: 20, nextLesson: 'Advanced Hooks Pattern' },
    3: { progress: 100, completed: true },
    7: { progress: 100, completed: true },
  },
}

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    // Placeholder for future actions (enroll, update progress, etc.)
  },
})

export const selectAllCourses = (state) => state.courses.items
export const selectCourseById = (id) => (state) =>
  state.courses.items.find((c) => c.id === Number(id))
export const selectEnrolledCourses = (state) => {
  return state.courses.enrolledIds.map((id) => {
    const course = state.courses.items.find((c) => c.id === id)
    const enrollment = state.courses.enrollment[id] || {}
    return { ...course, ...enrollment }
  })
}

export default coursesSlice.reducer
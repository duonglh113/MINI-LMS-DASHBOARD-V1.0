import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchCourses as fetchCoursesApi } from '../services/courseService'

export const fetchCourses = createAsyncThunk(
  'courses/fetchCourses',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchCoursesApi()
      return data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const initialState = {
  items: [],
  enrolledIds: [1, 5, 3, 7],
  enrollment: {
    1: { progress: 75, nextLesson: 'Building REST APIs' },
    5: { progress: 20, nextLesson: 'Advanced Hooks Pattern' },
    3: { progress: 100, completed: true },
    7: { progress: 100, completed: true },
  },
  favoriteIds: [],
  loading: false,
  error: null,
}

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null
    },
    toggleFavorite(state, action) {
      const courseId = action.payload
      const index = state.favoriteIds.indexOf(courseId)
      if (index === -1) {
        state.favoriteIds.push(courseId)
      } else {
        state.favoriteIds.splice(index, 1)
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError, toggleFavorite } = coursesSlice.actions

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
export const selectFavoriteIds = (state) => state.courses.favoriteIds
export const selectFavoriteCourses = (state) =>
  state.courses.favoriteIds
    .map((id) => state.courses.items.find((c) => c.id === id))
    .filter(Boolean)
export const selectIsFavorite = (courseId) => (state) =>
  state.courses.favoriteIds.includes(courseId)
export const selectCoursesLoading = (state) => state.courses.loading
export const selectCoursesError = (state) => state.courses.error

export default coursesSlice.reducer
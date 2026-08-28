import coursesData from '../data/courses'

// Simulate network delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Flag to simulate errors for testing
let shouldFailNext = false

export const setShouldFailNext = (value) => {
  shouldFailNext = value
}

export async function fetchCourses() {
  await delay(800)

  if (shouldFailNext) {
    shouldFailNext = false
    throw new Error('Failed to load courses. Please try again later.')
  }

  // Simulate random error (10% chance) — comment out for stable dev
  // if (Math.random() < 0.1) {
  //   throw new Error('Network error: Unable to fetch courses.')
  // }

  return [...coursesData]
}

export async function fetchCourseById(id) {
  await delay(400)

  if (shouldFailNext) {
    shouldFailNext = false
    throw new Error('Failed to load course details.')
  }

  const course = coursesData.find((c) => c.id === Number(id))
  if (!course) {
    throw new Error('Course not found.')
  }
  return { ...course }
}
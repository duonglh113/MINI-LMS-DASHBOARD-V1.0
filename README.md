# SkillForge Academy — LMS Dashboard

A modern Learning Management System (LMS) dashboard built with **React 19**, **Redux Toolkit**, and **Vite**. Features a Dark Slate/Indigo theme, course catalog, enrollment tracking, and protected dashboard routes.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React 19 |
| **State Management** | Redux Toolkit (auth + courses slices) |
| **Routing** | React Router DOM v7 (nested routes, private routes) |
| **Build Tool** | Vite 8 |
| **Deployment** | Vercel (SPA with rewrites) |

## Features

- **Public Pages**: Home with hero, Courses catalog, Course Detail, Login
- **Dashboard Pages**: Overview stats, My Courses (with progress tracking), Profile, Settings
- **Authentication**: Mock login/logout flow with Redux state, protected routes via `PrivateRoute`
- **Data Loading**: Async thunks with loading/error/empty states, retry on error
- **Responsive**: Dark theme (Slate-950 + Indigo-500), mobile-friendly layouts

## Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── course/         # CourseCard, CourseInfo
│   ├── Header.jsx
│   ├── Sidebar.jsx
│   └── PrivateRoute.jsx
├── layouts/            # MainLayout (public), DashboardLayout (private)
├── pages/
│   ├── public/         # Home, Courses, CourseDetail, Login
│   └── dashboard/      # DashboardHome, MyCourses, Profile, Settings
│   └── NotFoundPage.jsx
├── store/              # Redux store, authSlice, coursesSlice
├── services/           # CourseService (mock async API)
├── data/               # Mock course data
├── App.jsx             # Route configuration
├── main.jsx            # Entry point (BrowserRouter + Redux Provider)
└── index.css           # Global styles (CSS custom properties)
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build for Production

```bash
npm run build
npm run preview
```

## Live Demo

[View on Vercel](https://skillforge-academy-psi.vercel.app/)

## License

MIT
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../../store/authSlice'
import './LoginPage.css'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isLoggedIn } = useSelector((state) => state.auth)

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (isLoggedIn) {
      navigate('/dashboard', { replace: true })
    }
  }, [isLoggedIn, navigate])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    dispatch(login(email.trim()))
    navigate('/dashboard', { replace: true })
  }

  const isDisabled = !email.trim()

  return (
    <div className="login">
      <div className="login__card">
        <div className="login__header">
          <span className="login__logo">⚡</span>
          <h1 className="login__title">Welcome Back</h1>
          <p className="login__desc">Sign in to your SkillForge account</p>
        </div>

        <form className="login__form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="btn btn--primary login__btn"
            disabled={isDisabled}
          >
            Sign In
          </button>
        </form>

        <p className="login__footer-text">
          Don&apos;t have an account? <a href="/">Contact admin</a>
        </p>
      </div>
    </div>
  )
}
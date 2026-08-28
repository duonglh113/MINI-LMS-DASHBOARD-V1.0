import './LoginPage.css'

export default function LoginPage() {
  return (
    <div className="login">
      <div className="login__card">
        <div className="login__header">
          <span className="login__logo">⚡</span>
          <h1 className="login__title">Welcome Back</h1>
          <p className="login__desc">Sign in to your SkillForge account</p>
        </div>

        <form className="login__form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="••••••••" />
          </div>
          <button type="submit" className="btn btn--primary login__btn">Sign In</button>
        </form>

        <p className="login__footer-text">
          Don&apos;t have an account? <a href="/">Contact admin</a>
        </p>
      </div>
    </div>
  )
}
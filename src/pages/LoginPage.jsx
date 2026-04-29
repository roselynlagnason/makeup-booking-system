import { useState } from 'react'
import api from '../api/axios'
import { saveCurrentUser } from '../utils/auth'
import logo from '../assets/logooo.jpg'

const initialLogin = {
  email: '',
  password: '',
}

const initialRegister = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  role: 'user',
}

export default function LoginPage({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [loginForm, setLoginForm] = useState(initialLogin)
  const [registerForm, setRegisterForm] = useState(initialRegister)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLoginChange = (e) => {
    const { name, value } = e.target
    setLoginForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleRegisterChange = (e) => {
    const { name, value } = e.target
    setRegisterForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      setLoading(true)

      const res = await api.post('/auth/login', {
        email: loginForm.email,
        password: loginForm.password,
      })

      saveCurrentUser(res.data.user)
      onLogin(res.data.user)
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!registerForm.name.trim()) {
      setError('Name is required')
      return
    }

    if (!registerForm.email.trim()) {
      setError('Email is required')
      return
    }

    if (!registerForm.password.trim()) {
      setError('Password is required')
      return
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    try {
      setLoading(true)

      const res = await api.post('/auth/register', {
        name: registerForm.name,
        email: registerForm.email,
        password: registerForm.password,
        role: registerForm.role,
      })

      setSuccess(res.data.message || 'Account created successfully')
      setRegisterForm(initialRegister)
      setMode('login')
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-shell">
        <section className="auth-left">
          <div className="auth-brand">
            <img src={logo} alt="GlowUp Studio" className="auth-logo" />
            <div>
              <h1>GlowUp Studio</h1>
              <p>Minimal beauty booking platform</p>
            </div>
          </div>

          <div className="auth-copy">
            <span className="auth-badge">Beauty Booking System</span>
            <h2>Elegant scheduling for users, control for admins.</h2>
            <p>
              Log in to manage your beauty appointments, or create an account
              to start booking make-up services with a clean and modern experience.
            </p>
          </div>

          {/* <div className="auth-highlight-grid">
            <div className="auth-highlight-card">
              <strong>User</strong>
              <span>Browse services</span>
              <span>Create bookings</span>
              <span>Track appointments</span>
            </div>

            <div className="auth-highlight-card">
              <strong>Admin</strong>
              <span>View all bookings</span>
              <span>Confirm schedules</span>
              <span>Manage appointments</span>
            </div>
          </div> */}
        </section>

        <section className="auth-right">
          <div className="auth-card">
            <div className="auth-tabs">
              <button
                type="button"
                className={mode === 'login' ? 'auth-tab active' : 'auth-tab'}
                onClick={() => {
                  setMode('login')
                  setError('')
                  setSuccess('')
                }}
              >
                Login
              </button>

              <button
                type="button"
                className={mode === 'register' ? 'auth-tab active' : 'auth-tab'}
                onClick={() => {
                  setMode('register')
                  setError('')
                  setSuccess('')
                }}
              >
                Register
              </button>
            </div>

            <div className="form-header auth-form-header">
              <h2>{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
              <p>
                {mode === 'login'
                  ? 'Sign in to continue to your dashboard.'
                  : 'Register a new account to start booking.'}
              </p>
            </div>

            {error && <div className="auth-alert auth-alert-error">{error}</div>}
            {success && <div className="auth-alert auth-alert-success">{success}</div>}

            {mode === 'login' ? (
              <form className="auth-form" onSubmit={handleLoginSubmit}>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={loginForm.email}
                    onChange={handleLoginChange}
                    placeholder="Enter your email"
                  />
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    value={loginForm.password}
                    onChange={handleLoginChange}
                    placeholder="Enter your password"
                  />
                </div>

                <button type="submit" className="primary-btn auth-submit-btn" disabled={loading}>
                  {loading ? 'Logging in...' : 'Log In'}
                </button>
              </form>
            ) : (
              <form className="auth-form" onSubmit={handleRegisterSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={registerForm.name}
                    onChange={handleRegisterChange}
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={registerForm.email}
                    onChange={handleRegisterChange}
                    placeholder="Enter your email"
                  />
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    value={registerForm.password}
                    onChange={handleRegisterChange}
                    placeholder="Create password"
                  />
                </div>

                <div className="form-group">
                  <label>Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={registerForm.confirmPassword}
                    onChange={handleRegisterChange}
                    placeholder="Confirm password"
                  />
                </div>

                {/* <div className="form-group">
                  <label>Account Type</label>
                  <select
                    name="role"
                    value={registerForm.role}
                    onChange={handleRegisterChange}
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div> */}

                <button type="submit" className="primary-btn auth-submit-btn" disabled={loading}>
                  {loading ? 'Creating account...' : 'Create Account'}
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
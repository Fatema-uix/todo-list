
import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/useAuth.js'
import { useNavigate, useLocation } from 'react-router'

function LoginPage() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const destination = location.state?.from?.pathname || '/todos'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [isLoggingOn, setIsLoggingOn] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      navigate(destination, { replace: true })
    }
  }, [isAuthenticated, destination, navigate])

  async function handleSubmit(event) {
    event.preventDefault()
    setIsLoggingOn(true)
    setAuthError('')

    try {
      const result = await login(email, password)

      if (!result.success) {
        setAuthError(result.error)
      } else {
        navigate(destination, { replace: true })
      }
    } catch {
      setAuthError('Login failed. Please try again.')
    } finally {
      setIsLoggingOn(false)
    }
  }

  return (
   <main className="content-page login-page">
      <h1>Login</h1>

      {authError && <p role="alert">{authError}</p>}

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button type="submit" disabled={isLoggingOn}>
          {isLoggingOn ? 'Logging in...' : 'Log On'}
        </button>
      </form>
    </main>
  )
}

export default LoginPage

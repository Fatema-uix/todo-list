
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../contexts/useAuth.js'
import Navigation from '../components/Navigation.jsx'

function Header() {
  const { token, logout } = useAuth()
  const [logoutError, setLogoutError] = useState('')
  const navigate = useNavigate()

  async function handleLogout() {
    setLogoutError('')

    const result = await logout()

    if (!result.success) {
      setLogoutError(result.error)
    } else {
      navigate('/login')
    }
  }

  return (
    <header>
      <h1>Todo List</h1>

      <Navigation />

      {token && (
        <button onClick={handleLogout}>
          Log Out
        </button>
      )}

      {logoutError && <p role="alert">{logoutError}</p>}
    </header>
  )
}

export default Header

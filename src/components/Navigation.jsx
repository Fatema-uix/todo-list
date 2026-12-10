
import { NavLink } from 'react-router'
import { useAuth } from '../contexts/useAuth.js'

function Navigation() {
  const { isAuthenticated } = useAuth()

  const getLinkStyle = ({ isActive }) => ({
    fontWeight: isActive ? 'bold' : 'normal',
    textDecoration: isActive ? 'underline' : 'none',
    marginRight: '15px',
  })

  return (
    <nav>
      <NavLink to="/about" style={getLinkStyle}>
        About
      </NavLink>

      {isAuthenticated ? (
        <>
          <NavLink to="/todos" style={getLinkStyle}>
            Todos
          </NavLink>

          <NavLink to="/profile" style={getLinkStyle}>
            Profile
          </NavLink>
        </>
      ) : (
        <NavLink to="/login" style={getLinkStyle}>
          Login
        </NavLink>
      )}
    </nav>
  )
}

export default Navigation

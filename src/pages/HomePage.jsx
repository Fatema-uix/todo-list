
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../contexts/useAuth.js'

function HomePage() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/todos')
    } else {
      navigate('/login')
    }
  }, [isAuthenticated, navigate])

  return <p>Redirecting...</p>
}

export default HomePage

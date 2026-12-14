
import { useEffect, useState } from 'react'
import { useAuth } from '../contexts/useAuth.js'

function ProfilePage() {
  const { email, token } = useAuth()

  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await fetch('/api/tasks', {
          headers: {
            'X-CSRF-TOKEN': token,
          },
          credentials: 'include',
        })

        if (!response.ok) {
          throw new Error('Failed to fetch tasks.')
        }

        const data = await response.json()
        setTasks(data.tasks)
      } catch (error) {
        setError(error.message)
      } finally {
        setIsLoading(false)
      }
    }

    if (token) {
      fetchTasks()
    }
  }, [token])

  const totalTasks = tasks.length
  const completedTasks = tasks.filter(
    (task) => task.isCompleted
  ).length
  const activeTasks = totalTasks - completedTasks

  const completionPercentage = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0

  if (isLoading) {
    return <p>Loading profile...</p>
  }

  if (error) {
    return <p role="alert">{error}</p>
  }

  return (
    <main className="content-page profile-page">
      <h1>My Profile</h1>

      <p>Email: {email}</p>

      <h2>My Todo Statistics</h2>

      <p>Total tasks: {totalTasks}</p>
      <p>Completed tasks: {completedTasks}</p>
      <p>Active tasks: {activeTasks}</p>
      <p>Completion percentage: {completionPercentage}%</p>
    </main>
  )
}

export default ProfilePage

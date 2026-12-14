
import { useSearchParams } from 'react-router'

function StatusFilter() {
  const [searchParams, setSearchParams] = useSearchParams()

  const statusFilter = searchParams.get('status') || 'all'

  function handleStatusChange(event) {
    const newStatus = event.target.value
    const newParams = new URLSearchParams(searchParams)

    if (newStatus === 'all') {
      newParams.delete('status')
    } else {
      newParams.set('status', newStatus)
    }

    newParams.set('page', '0')

    if (!newParams.has('limit')) {
      newParams.set('limit', '5')
    }

    setSearchParams(newParams)
  }

  return (
    <div className="filter-control">
      <label htmlFor="status-filter">Filter by status:</label>

      <select
        id="status-filter"
        value={statusFilter}
        onChange={handleStatusChange}
      >
        <option value="all">All Todos</option>
        <option value="active">Active Todos</option>
        <option value="completed">Completed Todos</option>
      </select>
    </div>
  )
}

export default StatusFilter

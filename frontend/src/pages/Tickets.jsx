import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { getTickets, getTicketStats } from '../features/tickets/ticketSlice'
import Spinner from '../components/Spinner'
import BackButton from '../components/BackButton'
import TicketItem from '../components/TicketItem'

function Tickets() {
  const { tickets, stats } = useSelector((state) => state.tickets)
  const [filterStatus, setFilterStatus] = useState(null)

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getTicketStats())
  }, [dispatch])

  useEffect(() => {
    dispatch(getTickets(filterStatus))
  }, [dispatch, filterStatus])

  if (!tickets) {
    return <Spinner />
  }

  const handleFilterChange = (status) => {
    setFilterStatus(status === filterStatus ? null : status)
  }

  return (
    <>
      <BackButton />
      <h1>Tickets</h1>

      {stats && (
        <div className='ticket-stats'>
          <button
            className={`filter-btn ${filterStatus === null ? 'active' : ''}`}
            onClick={() => handleFilterChange(null)}
          >
            All ({stats.total})
          </button>
          <button
            className={`filter-btn ${filterStatus === 'opened' ? 'active' : ''}`}
            onClick={() => handleFilterChange('opened')}
          >
            Opened ({stats.opened})
          </button>
          <button
            className={`filter-btn ${filterStatus === 'closed' ? 'active' : ''}`}
            onClick={() => handleFilterChange('closed')}
          >
            Closed ({stats.closed})
          </button>
        </div>
      )}

      <div className='tickets'>
        <div className='ticket-headings'>
          <div>Date</div>
          <div>Product</div>
          <div>Status</div>
          <div></div>
        </div>
        {tickets.length === 0 ? (
          <div className='no-tickets'>No tickets found</div>
        ) : (
          tickets.map((ticket) => (
            <TicketItem key={ticket._id} ticket={ticket} />
          ))
        )}
      </div>
    </>
  )
}

export default Tickets

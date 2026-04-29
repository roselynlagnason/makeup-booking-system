export default function BookingList({
  bookings,
  deleteBooking,
  setEditingBooking,
  setPage,
}) {
  if (!bookings.length) {
    return (
      <div className="empty-box">
        <h3>No bookings yet</h3>
        <p>Your appointment records will appear here.</p>
      </div>
    )
  }

  return (
    <div className="booking-list">
      {bookings.map((booking) => (
        <div key={booking.id} className="booking-card">
          <div className="booking-top">
            <div>
              <h3>{booking.customerName}</h3>
              <p>{booking.service}</p>
            </div>
            <span className={`status-badge status-${booking.status.toLowerCase()}`}>
              {booking.status}
            </span>
          </div>

          <div className="booking-info-grid">
            <p><strong>Email:</strong> {booking.email}</p>
            <p><strong>Phone:</strong> {booking.phone}</p>
            <p><strong>Date:</strong> {new Date(booking.appointmentDate).toLocaleDateString()}</p>
            <p><strong>Time:</strong> {booking.appointmentTime}</p>
            <p><strong>Price:</strong> ₱{booking.price}</p>
            <p><strong>Duration:</strong> {booking.duration}</p>
          </div>

          {booking.address && <p><strong>Address:</strong> {booking.address}</p>}
          {booking.notes && <p><strong>Notes:</strong> {booking.notes}</p>}

          <div className="booking-actions">
            <button
              className="mini-btn confirm-btn"
              onClick={() => {
                setEditingBooking(booking)
                setPage('booking')
              }}
            >
              Edit
            </button>

            <button
              className="danger-btn"
              onClick={() => {
                const confirmDelete = window.confirm(
                  'Are you sure you want to cancel this booking?'
                )
                if (confirmDelete) {
                  deleteBooking(booking.id)
                }
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
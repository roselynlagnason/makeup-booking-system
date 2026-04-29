export default function AdminPanel({
  bookings,
  updateBookingStatus,
  deleteBooking,
  stats,
}) {
  return (
    <div className="admin-panel">
      <div className="admin-stats">
        <div className="stat-box glass">
          <span>Total</span>
          <strong>{stats.total}</strong>
        </div>
        <div className="stat-box glass">
          <span>Pending</span>
          <strong>{stats.pending}</strong>
        </div>
        <div className="stat-box glass">
          <span>Confirmed</span>
          <strong>{stats.confirmed}</strong>
        </div>
        <div className="stat-box glass">
          <span>Completed</span>
          <strong>{stats.completed}</strong>
        </div>
      </div>

      

      <div className="admin-table-wrap glass">
        <h2>Appointment Management</h2>
        <div className="admin-table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Service</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center' }}>
                    No appointments found.
                  </td>
                </tr>
              ) : (
                bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.customerName}</td>
                    <td>{booking.service}</td>
                    <td>{booking.appointmentDate}</td>
                    <td>{booking.appointmentTime}</td>
                    <td>
                      <span
                        className={`status-badge status-${booking.status.toLowerCase()}`}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="mini-btn confirm-btn"
                          onClick={() =>
                            updateBookingStatus(booking.id, 'Confirmed')
                          }
                        >
                          Confirm
                        </button>

                        <button
                          className="mini-btn complete-btn"
                          onClick={() =>
                            updateBookingStatus(booking.id, 'Completed')
                          }
                        >
                          Complete
                        </button>

                        <button
                          className="mini-btn delete-mini-btn"
                          onClick={() => {
                            const confirmDelete = window.confirm(
                              "Are you sure you want to remove this booking?"
                            );

                            if (confirmDelete) {
                              deleteBooking(booking.id);
                            }
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
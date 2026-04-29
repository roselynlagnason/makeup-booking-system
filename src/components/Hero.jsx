export default function Hero({ setPage, stats, setEditingBooking }) {
  return (
    <section className="hero">
      <div className="hero-text glass">
        <span className="badge">Make-Up Booking</span>

        <h1>Enhance Your Beauty with GlowUp Studio</h1>

        <p>
          Book your professional make-up session with ease and experience
          premium beauty services.
        </p>

        <div className="hero-actions">
          <button
            className="primary-btn"
            onClick={() => {
              if (setEditingBooking) setEditingBooking(null)
              setPage('booking')
            }}
          >
            Book Now
          </button>
        </div>
      </div>

      {/* <div className="hero-card glass">
        <h3>Bookings Overview</h3>

        <div className="stat-grid">
          <div className="stat-box">
            <span>Total</span>
            <strong>{stats.total}</strong>
          </div>

          <div className="stat-box">
            <span>Pending</span>
            <strong>{stats.pending}</strong>
          </div>

          <div className="stat-box">
            <span>Confirmed</span>
            <strong>{stats.confirmed}</strong>
          </div>

          <div className="stat-box">
            <span>Completed</span>
            <strong>{stats.completed}</strong>
          </div>
        </div>
      </div> */}
    </section>
  )
}
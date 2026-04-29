export default function Navbar({ page, setPage }) {
  const items = [
    { key: 'home', label: 'Home' },
    { key: 'booking', label: 'Book Now' },
    { key: 'my-bookings', label: 'My Bookings' },
    { key: 'admin', label: 'Admin' },
  ]

  return (
    <header className="navbar">
      <div className="brand-wrap">
        <div className="brand-logo">💄</div>
        <div>
          <h2>GlowUp Studio</h2>
          <p>Make-Up Booking System</p>
        </div>
      </div>

      <nav className="nav-links">
        {items.map((item) => (
          <button
            key={item.key}
            className={page === item.key ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setPage(item.key)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  )
}
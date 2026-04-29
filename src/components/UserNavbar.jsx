import logo from '../assets/logooo.jpg'

export default function UserNavbar({ page, setPage, onLogout, currentUser }) {
  const items = [
    { key: 'home', label: 'Home' },
    { key: 'booking', label: 'Book Now' },
    { key: 'my-bookings', label: 'My Bookings' },
  ]

  return (
    <header className="navbar">
      {/* LEFT SIDE */}
      <div className="brand-wrap">
        <img src={logo} alt="logo" className="logo" />
        <div>
          <h2>GlowUp Studio</h2>
          <div className="user-chip">
            <span>{currentUser?.name}</span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <nav className="nav-links">
        {items.map((item) => (
          <button
            key={item.key}
            className={`nav-btn ${page === item.key ? 'active' : ''}`}
            onClick={() => setPage(item.key)}
          >
            {item.label}
          </button>
        ))}

        <button
          className="logout-btn"
          onClick={() => {
            const confirmLogout = window.confirm("Are you sure you want to Logout?");
            if (confirmLogout) onLogout();
          }}
        >
          Logout
        </button>
      </nav>
    </header>
  )
}
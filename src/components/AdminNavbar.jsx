import logo from '../assets/logooo.jpg'   // adjust path if needed

export default function AdminNavbar({ page, setPage, onLogout, currentUser }) {
  return (
    <header className="navbar">
      <div className="brand-wrap">

        <img
          src={logo}
          alt="GlowUp Studio"
          className="brand-logo"
        />

        <div>
          <h2>GlowUp Studio</h2>
          <p className="user-chip">
            {currentUser?.name} Admin
          </p>
        </div>

      </div>

      <nav className="nav-links">
        <button
          className={page === 'dashboard' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => setPage('dashboard')}
        >
          Dashboard
        </button>

        <button
          className="nav-btn logout-btn"
          onClick={() => {
            const confirmLogout = window.confirm(
              "Are you sure you want to log out?"
            );
            if (confirmLogout) {
              onLogout();
            }
          }}
        >
          Logout
        </button>
      </nav>
    </header>
  )
}
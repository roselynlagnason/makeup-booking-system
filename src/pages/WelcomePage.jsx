import bgImage from '../assets/bg.jpg'
import logo from '../assets/logooo.jpg'

export default function WelcomePage({ onStart }) {
  return (
    <main className="welcome-page">
      <section className="welcome-shell">
        <div className="welcome-left">
          <div className="welcome-brand">
            <img src={logo} alt="GlowUp Studio" className="welcome-logo" />
            <div>
              <span className="welcome-brand-name">GlowUp Studio</span>
              <p className="welcome-brand-sub">Professional Make-Up Booking</p>
            </div>
          </div>

          <span className="welcome-pill">Beauty Booking Platform</span>

          <h1>
            Book Your Make-Up <br />
            Session with Style
          </h1>

          <p className="welcome-description">
            Discover a smoother way to book professional make-up services,
            manage appointments, and showcase your preferred beauty look in one elegant platform.
          </p>

          <div className="welcome-actions">
            <button className="welcome-btn" onClick={onStart}>
              Get Started
            </button>
          </div>

          <div className="welcome-features">
            <div className="welcome-feature-card">
              <strong>Easy Booking</strong>
              <span>Reserve your preferred date and time smoothly.</span>
            </div>

            <div className="welcome-feature-card">
              <strong>Beauty Services</strong>
              <span>Explore curated make-up looks for every occasion.</span>
            </div>

            <div className="welcome-feature-card">
              <strong>Modern Experience</strong>
              <span>Enjoy a polished and elegant booking interface.</span>
            </div>
          </div>
        </div>

      
      </section>
    </main>
  )
}
import { useEffect, useState } from 'react'

export default function ServiceCard({ service, onSelect }) {
  const images = service.images || []   // ✅ FIX: define images
  const [current, setCurrent] = useState(0) // ✅ FIX: missing state
  const [paused, setPaused] = useState(false)

  // ✅ AUTO SLIDE (ONLY ONE useEffect)
  useEffect(() => {
    if (!images.length || paused) return

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 2500)

    return () => clearInterval(interval)
  }, [images, paused])

  return (
    <div className="service-card glass">

      {/* IMAGE CAROUSEL */}
      <div
        className="service-image-wrap"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {images.length > 0 && (
          <img
            key={current}
            src={images[current]}
            alt={service.name}
            className="service-image"
          />
        )}
      </div>

      {/* TEXT */}
      <div className="service-top">
        <h3>{service.name}</h3>
        <span className="service-price">₱{service.price}</span>
      </div>

      <p>{service.description}</p>

      <div className="service-meta">
        <span>{service.duration}</span>
      </div>

      {/* {onSelect && (
        <button
          className="primary-btn small-btn"
          onClick={() => onSelect(service)}
        >
          Select Service
        </button>
      )} */}
    </div>
  )
}
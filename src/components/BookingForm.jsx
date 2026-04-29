// import { useEffect, useState } from 'react'

// const initialForm = {
//   customerName: '',
//   email: '',
//   phone: '',
//   service: '',
//   appointmentDate: '',
//   appointmentTime: '',
//   address: '',
//   notes: '',
// }

// export default function BookingForm({
//   addBooking,
//   updateBooking,
//   editingBooking,
//   services = [],
//   currentUser,
// }) {
//   const [form, setForm] = useState(initialForm)
//   const [errors, setErrors] = useState({})
//   const [success, setSuccess] = useState('')

//  useEffect(() => {
//   if (editingBooking) {
//     setForm({
//       customerName: editingBooking.customerName || '',
//       email: editingBooking.email || '',
//       phone: editingBooking.phone || '',
//       service: editingBooking.service || '',
//       appointmentDate: editingBooking.appointmentDate
//         ? new Date(editingBooking.appointmentDate).toISOString().split('T')[0]
//         : '',
//       appointmentTime: editingBooking.appointmentTime || '',
//       address: editingBooking.address || '',
//       notes: editingBooking.notes || '',
//     })
//   } else {
//     setForm({
//       customerName: '',
//       email: '',
//       phone: '',
//       service: '',
//       appointmentDate: '',
//       appointmentTime: '',
//       address: '',
//       notes: '',
//     })
//   }
// }, [editingBooking])

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setForm((prev) => ({ ...prev, [name]: value }))
//   }

//   const validate = () => {
//     const newErrors = {}

//     if (!form.customerName.trim()) {
//       newErrors.customerName = 'Full name is required'
//     }

//     if (!form.email.trim()) {
//       newErrors.email = 'Email is required'
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
//       newErrors.email = 'Enter a valid email'
//     }

//     const cleanedPhone = form.phone.replace(/\D/g, '')
//     if (!cleanedPhone) {
//       newErrors.phone = 'Phone number is required'
//     } else if (!/^\d{10,13}$/.test(cleanedPhone)) {
//       newErrors.phone = 'Enter a valid phone number'
//     }

//     if (!form.service) {
//       newErrors.service = 'Please choose a service'
//     }

//     if (!form.appointmentDate) {
//       newErrors.appointmentDate = 'Date is required'
//     }

//     if (!form.appointmentTime) {
//       newErrors.appointmentTime = 'Time is required'
//     }

//     setErrors(newErrors)
//     return Object.keys(newErrors).length === 0
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setSuccess('')

//     if (!validate()) return

//     const selectedService = services.find((item) => item.name === form.service)

//     const payload = {
//       customerName: form.customerName,
//       email: form.email,
//       phone: form.phone,
//       service: form.service,
//       price: Number(selectedService?.price || 0),
//       duration: selectedService?.duration || '',
//       appointmentDate: form.appointmentDate,
//       appointmentTime: form.appointmentTime,
//       address: form.address,
//       notes: form.notes,
//     }

//     try {
//       if (editingBooking && updateBooking) {
//         await updateBooking(editingBooking.id, payload)
//         setSuccess('Booking updated successfully!')
//       } else {
//         await addBooking(payload)
//         setSuccess('Booking created successfully!')
//       }

//       setForm({
//         ...initialForm,
//         customerName: currentUser?.name || '',
//         email: currentUser?.email || '',
//       })
//       setErrors({})
//     } catch (error) {
//       setErrors({
//         general: error?.response?.data?.message || 'Failed to save booking',
//       })
//     }
//   }

//   return (
//     <form className="booking-form glass" onSubmit={handleSubmit}>
//       <div className="form-header">
//         <h2>{editingBooking ? 'Edit Appointment' : 'Book Your Appointment'}</h2>
//         <p>
//           {editingBooking
//             ? 'Update the booking details below.'
//             : 'Fill out the details below to reserve your make-up session.'}
//         </p>
//       </div>

//       {success && <div className="success-box">{success}</div>}
//       {errors.general && <div className="auth-alert auth-alert-error">{errors.general}</div>}

//       <div className="form-grid">
//         <div>
//           <label>Full Name</label>
//           <input
//             type="text"
//             name="customerName"
//             value={form.customerName}
//             onChange={handleChange}
//             placeholder="Enter full name"
//           />
//           {errors.customerName && (
//             <small className="error-text">{errors.customerName}</small>
//           )}
//         </div>

//         <div>
//           <label>Email</label>
//           <input
//             type="email"
//             name="email"
//             value={form.email}
//             onChange={handleChange}
//             placeholder="Enter email"
//           />
//           {errors.email && (
//             <small className="error-text">{errors.email}</small>
//           )}
//         </div>

//         <div>
//           <label>Phone</label>
//           <input
//             type="text"
//             name="phone"
//             value={form.phone}
//             onChange={handleChange}
//             placeholder="Enter phone number"
//           />
//           {errors.phone && (
//             <small className="error-text">{errors.phone}</small>
//           )}
//         </div>

//         <div>
//           <label>Service</label>
//           <select
//             name="service"
//             value={form.service}
//             onChange={handleChange}
//           >
//             <option value="">Select service</option>
//             {services.map((service) => (
//               <option key={service.id} value={service.name}>
//                 {service.name} - ₱{service.price}
//               </option>
//             ))}
//           </select>
//           {errors.service && (
//             <small className="error-text">{errors.service}</small>
//           )}
//         </div>

//         <div>
//           <label>Appointment Date</label>
//           <input
//             type="date"
//             name="appointmentDate"
//             value={form.appointmentDate}
//             onChange={handleChange}
//           />
//           {errors.appointmentDate && (
//             <small className="error-text">{errors.appointmentDate}</small>
//           )}
//         </div>

//         <div>
//           <label>Appointment Time</label>
//           <input
//             type="time"
//             name="appointmentTime"
//             value={form.appointmentTime}
//             onChange={handleChange}
//           />
//           {errors.appointmentTime && (
//             <small className="error-text">{errors.appointmentTime}</small>
//           )}
//         </div>
//       </div>

//       <div className="form-group full-width">
//         <label>Address</label>
//         <input
//           type="text"
//           name="address"
//           value={form.address}
//           onChange={handleChange}
//           placeholder="Enter address if home service"
//         />
//       </div>

//       <div className="form-group full-width">
//         <label>Notes</label>
//         <textarea
//           name="notes"
//           rows="4"
//           value={form.notes}
//           onChange={handleChange}
//           placeholder="Preferred style, skin concerns, pegs, etc."
//         />
//       </div>

//       <button type="submit" className="primary-btn submit-btn">
//         {editingBooking ? 'Update Booking' : 'Confirm Booking'}
//       </button>
//     </form>
//   )
// }










import { useEffect, useMemo, useState } from 'react'
import api from '../api/axios'

const initialForm = {
  customerName: '',
  email: '',
  phone: '',
  service: '',
  appointmentDate: '',
  appointmentTime: '',
  address: '',
  notes: '',
}

export default function BookingForm({
  addBooking,
  updateBooking,
  editingBooking,
  services = [],
}) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')
  const [unavailableSlots, setUnavailableSlots] = useState([])
  const [loadingSlots, setLoadingSlots] = useState(false)

  useEffect(() => {
    if (editingBooking) {
      setForm({
        customerName: editingBooking.customerName || '',
        email: editingBooking.email || '',
        phone: editingBooking.phone || '',
        service: editingBooking.service || '',
        appointmentDate: editingBooking.appointmentDate
          ? new Date(editingBooking.appointmentDate).toISOString().split('T')[0]
          : '',
        appointmentTime: editingBooking.appointmentTime || '',
        address: editingBooking.address || '',
        notes: editingBooking.notes || '',
      })
    } else {
      setForm(initialForm)
    }
  }, [editingBooking])

  const selectedService = useMemo(() => {
    return services.find((item) => item.name === form.service)
  }, [services, form.service])

  const allTimeSlots = useMemo(() => {
    const slots = []
    for (let hour = 8; hour <= 20; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        if (hour === 20 && minute > 0) continue
        slots.push(
          `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
        )
      }
    }
    return slots
  }, [])

  useEffect(() => {
    const fetchUnavailableSlots = async () => {
      if (!form.appointmentDate || !selectedService?.id) {
        setUnavailableSlots([])
        return
      }

      try {
        setLoadingSlots(true)

        const params = {
          date: form.appointmentDate,
          serviceId: selectedService.id,
        }

        if (editingBooking?.id) {
          params.excludeBookingId = editingBooking.id
        }

        const res = await api.get('/booking/unavailable-slots', { params })
        setUnavailableSlots(res.data || [])
      } catch (error) {
        console.error('UNAVAILABLE SLOTS ERROR:', error)
        setUnavailableSlots([])
      } finally {
        setLoadingSlots(false)
      }
    }

    fetchUnavailableSlots()
  }, [form.appointmentDate, selectedService?.id, editingBooking?.id])

  const availableTimeSlots = useMemo(() => {
    const filtered = allTimeSlots.filter((slot) => !unavailableSlots.includes(slot))

    // when editing, keep the current booking time visible even if it would otherwise disappear
    if (
      editingBooking &&
      form.appointmentTime &&
      !filtered.includes(form.appointmentTime)
    ) {
      return [...filtered, form.appointmentTime].sort()
    }

    return filtered
  }, [allTimeSlots, unavailableSlots, editingBooking, form.appointmentTime])

  const isFullyBooked =
    form.appointmentDate &&
    selectedService &&
    availableTimeSlots.length === 0

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'appointmentDate' || name === 'service'
        ? { appointmentTime: '' }
        : {}),
    }))
  }

  const validate = () => {
    const newErrors = {}

    if (!form.customerName.trim()) {
      newErrors.customerName = 'Full name is required'
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Invalid email format'
    }

    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    }

    if (!form.service) {
      newErrors.service = 'Please select a service'
    }

    if (!form.appointmentDate) {
      newErrors.appointmentDate = 'Please select a date'
    }

    if (!form.appointmentTime) {
      newErrors.appointmentTime = 'Please select time'
    } else if (
      unavailableSlots.includes(form.appointmentTime) &&
      form.appointmentTime !== editingBooking?.appointmentTime
    ) {
      newErrors.appointmentTime = 'This time is already taken'
    }

    if (isFullyBooked && !editingBooking) {
      newErrors.appointmentTime = 'Fully booked for this day'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSuccess('')

    if (!validate()) return

    const payload = {
      customerName: form.customerName,
      email: form.email,
      phone: form.phone,
      service: selectedService?.name,
      price: Number(selectedService?.price || 0),
      duration: selectedService?.duration || '',
      appointmentDate: form.appointmentDate,
      appointmentTime: form.appointmentTime,
      address: form.address,
      notes: form.notes,
    }

    try {
      if (editingBooking && updateBooking) {
        await updateBooking(editingBooking.id, payload)
        setSuccess('Booking updated!')
      } else {
        await addBooking(payload)
        setSuccess('Booking successful!')
      }

      setForm(initialForm)
      setUnavailableSlots([])
      setErrors({})
    } catch (error) {
      setErrors({
        general: error?.response?.data?.message || 'Booking failed',
      })
    }
  }

  return (
    <form className="booking-form glass" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>{editingBooking ? 'Edit Appointment' : 'Book Your Appointment'}</h2>
        <p>
          {editingBooking
            ? 'Update the booking details below.'
            : 'Fill out the details below to reserve your make-up session.'}
        </p>
      </div>

      {success && <div className="success-box">{success}</div>}
      {errors.general && <div className="auth-alert auth-alert-error">{errors.general}</div>}

      <div className="form-grid">
        <div>
          <label>Full Name</label>
          <input
            type="text"
            name="customerName"
            value={form.customerName}
            onChange={handleChange}
            placeholder="Enter full name"
          />
          {errors.customerName && <small className="error-text">{errors.customerName}</small>}
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
          {errors.email && <small className="error-text">{errors.email}</small>}
        </div>

        <div>
          <label>Phone</label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
          {errors.phone && <small className="error-text">{errors.phone}</small>}
        </div>

        <div>
          <label>Service</label>
          <select name="service" value={form.service} onChange={handleChange}>
            <option value="">Select service</option>
            {services.map((service) => (
              <option key={service.id} value={service.name}>
                {service.name} - ₱{service.price}
              </option>
            ))}
          </select>
          {errors.service && <small className="error-text">{errors.service}</small>}
        </div>

        <div>
          <label>Appointment Date</label>
          <input
            type="date"
            name="appointmentDate"
            value={form.appointmentDate}
            onChange={handleChange}
          />
          {errors.appointmentDate && (
            <small className="error-text">{errors.appointmentDate}</small>
          )}
        </div>

        <div>
          <label>Appointment Time</label>

          {loadingSlots ? (
            <div className="slot-loading">Checking available time slots...</div>
          ) : isFullyBooked && !editingBooking ? (
            <div className="fully-booked-box">This date is fully booked.</div>
          ) : (
            <select
              name="appointmentTime"
              value={form.appointmentTime}
              onChange={handleChange}
              disabled={!form.appointmentDate || !selectedService}
            >
              <option value="">
                {!form.appointmentDate || !selectedService
                  ? 'Select date and service first'
                  : 'Select available time'}
              </option>

              {availableTimeSlots.map((time) => (
                <option key={time} value={time}>
                  {time}
                  {editingBooking?.appointmentTime === time ? ' (Current)' : ''}
                </option>
              ))}
            </select>
          )}

          {errors.appointmentTime && (
            <small className="error-text">{errors.appointmentTime}</small>
          )}
        </div>
      </div>

      <div className="form-group full-width">
        <label>Address</label>
        <input
          type="text"
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Enter address if home service"
        />
      </div>

      <div className="form-group full-width">
        <label>Notes</label>
        <textarea
          name="notes"
          rows="4"
          value={form.notes}
          onChange={handleChange}
          placeholder="Preferred style, skin concerns, pegs, etc."
        />
      </div>

      <button
        type="submit"
        className="primary-btn submit-btn"
        disabled={loadingSlots || (isFullyBooked && !editingBooking)}
      >
        {editingBooking ? 'Update Booking' : 'Confirm Booking'}
      </button>
    </form>
  )
}
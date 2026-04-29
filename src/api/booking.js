import api from './axios'

export const createBooking = async (data) => {
  const res = await api.post('/booking', data)
  return res.data
}

export const getUserBookings = async (userId) => {
  const res = await api.get(`/booking/user/${userId}`)
  return res.data
}

export const getAllBookings = async () => {
  const res = await api.get('/booking')
  return res.data
}

export const updateBooking = async (id, data) => {
  const res = await api.patch(`/booking/${id}`, data)
  return res.data
}

export const updateBookingStatus = async (id, status) => {
  const res = await api.patch(`/booking/${id}/status`, { status })
  return res.data
}

export const deleteBooking = async (id) => {
  const res = await api.delete(`/booking/${id}`)
  return res.data
}
import { useEffect, useMemo, useState } from 'react'
import api from './api/axios'
import { getCurrentUser, logoutUser } from './utils/auth'

import WelcomePage from './pages/WelcomePage'
import LoginPage from './pages/LoginPage'
import UserNavbar from './components/UserNavbar'
import AdminNavbar from './components/AdminNavbar'

import UserHomePage from './pages/user/UserHomePage'
import UserBookingPage from './pages/user/UserBookingPage'
import UserBookingsPage from './pages/user/UserBookingsPage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'

export default function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const [page, setPage] = useState('home')
  const [bookings, setBookings] = useState([])
  const [services, setServices] = useState([])
  const [editingBooking, setEditingBooking] = useState(null)
  const [showWelcome, setShowWelcome] = useState(true)

  useEffect(() => {
    const savedUser = getCurrentUser()

    if (savedUser) {
      setCurrentUser(savedUser)
      setShowWelcome(false)
      setPage(savedUser.role === 'admin' ? 'dashboard' : 'home')
    }
  }, [])

  const loadServices = async () => {
    try {
      const res = await api.get('/services')
      setServices(res.data)
    } catch (error) {
      console.error('LOAD SERVICES ERROR:', error)
    }
  }

  const loadBookings = async (user) => {
    if (!user) return

    try {
      if (user.role === 'admin') {
        const res = await api.get('/booking')
        setBookings(res.data)
      } else {
        const res = await api.get(`/booking/user/${user.id}`)
        setBookings(res.data)
      }
    } catch (error) {
      console.error('LOAD BOOKINGS ERROR:', error)
    }
  }

  useEffect(() => {
    loadServices()
  }, [])

  useEffect(() => {
    if (currentUser) {
      loadBookings(currentUser)
    }
  }, [currentUser])

  const stats = useMemo(() => {
    const pending = bookings.filter((b) => b.status === 'Pending').length
    const confirmed = bookings.filter((b) => b.status === 'Confirmed').length
    const completed = bookings.filter((b) => b.status === 'Completed').length

    return {
      total: bookings.length,
      pending,
      confirmed,
      completed,
    }
  }, [bookings])

  const handleLogin = (user) => {
    setCurrentUser(user)
    setShowWelcome(false)
    setPage(user.role === 'admin' ? 'dashboard' : 'home')
  }

  const handleLogout = () => {
    logoutUser()
    setCurrentUser(null)
    setBookings([])
    setEditingBooking(null)
    setShowWelcome(true)
    setPage('home')
  }

  const addBooking = async (bookingData) => {
    if (!currentUser) return

    try {
      await api.post('/booking', {
        userId: currentUser.id,
        ...bookingData,
      })

      await loadBookings(currentUser)
      setEditingBooking(null)
      setPage('my-bookings')
    } catch (error) {
      console.error('ADD BOOKING ERROR:', error)
      throw error
    }
  }

  const updateExistingBooking = async (id, bookingData) => {
    try {
      await api.patch(`/booking/${id}`, bookingData)
      await loadBookings(currentUser)
      setEditingBooking(null)
      setPage('my-bookings')
    } catch (error) {
      console.error('UPDATE BOOKING ERROR:', error)
      throw error
    }
  }

  const deleteBooking = async (id) => {
    try {
      await api.delete(`/booking/${id}`)
      await loadBookings(currentUser)
    } catch (error) {
      console.error('DELETE BOOKING ERROR:', error)
    }
  }

  const updateBookingStatus = async (id, status) => {
    try {
      await api.patch(`/booking/${id}/status`, { status })
      await loadBookings(currentUser)
    } catch (error) {
      console.error('UPDATE BOOKING STATUS ERROR:', error)
    }
  }

  if (!currentUser && showWelcome) {
    return <WelcomePage onStart={() => setShowWelcome(false)} />
  }

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />
  }

  const isAdmin = currentUser.role === 'admin'

  return (
    <div className="app-shell">
      {isAdmin ? (
        <AdminNavbar
          page={page}
          setPage={setPage}
          onLogout={handleLogout}
          currentUser={currentUser}
        />
      ) : (
        <UserNavbar
          page={page}
          setPage={setPage}
          onLogout={handleLogout}
          currentUser={currentUser}
        />
      )}

      {!isAdmin && page === 'home' && (
        <UserHomePage
          setPage={setPage}
          stats={stats}
          services={services}
          setEditingBooking={setEditingBooking}
        />
      )}

      {!isAdmin && page === 'booking' && (
        <UserBookingPage
          addBooking={addBooking}
          updateBooking={updateExistingBooking}
          editingBooking={editingBooking}
          services={services}
          currentUser={currentUser}
        />
      )}

      {!isAdmin && page === 'my-bookings' && (
        <UserBookingsPage
          bookings={bookings}
          deleteBooking={deleteBooking}
          setEditingBooking={setEditingBooking}
          setPage={setPage}
        />
      )}

      {isAdmin && page === 'dashboard' && (
        <AdminDashboardPage
          bookings={bookings}
          updateBookingStatus={updateBookingStatus}
          deleteBooking={deleteBooking}
          stats={stats}
        />
      )}
    </div>
  )
}
import BookingList from '../../components/BookingList'

export default function UserBookingsPage({
  bookings,
  deleteBooking,
  setEditingBooking,
  setPage,
}) {
  return (
    <main className="page-container">
      <div className="section-title left-title">
        <h2>My Bookings</h2>
        <p>View your appointment requests here.</p>
      </div>

      <BookingList
        bookings={bookings}
        deleteBooking={deleteBooking}
        setEditingBooking={setEditingBooking}
        setPage={setPage}
      />
    </main>
  )
}
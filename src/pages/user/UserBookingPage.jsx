import BookingForm from '../../components/BookingForm'

export default function UserBookingPage({
  addBooking,
  updateBooking,
  editingBooking,
  services,
  currentUser,
}) {
  return (
    <main className="page-container">
      <BookingForm
        addBooking={addBooking}
        updateBooking={updateBooking}
        editingBooking={editingBooking}
        services={services}
        currentUser={currentUser}
      />
    </main>
  )
}
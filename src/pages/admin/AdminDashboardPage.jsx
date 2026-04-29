import AdminPanel from '../../components/AdminPanel'

export default function AdminDashboardPage({
  bookings,
  updateBookingStatus,
  deleteBooking,
  stats,
}) {
  return (
    <main className="page-container">
      <div className="section-title left-title">
        <h2>Admin Dashboard</h2>
        <p>Manage and monitor all customer bookings.</p>
      </div>

      <AdminPanel
        bookings={bookings}
        updateBookingStatus={updateBookingStatus}
        deleteBooking={deleteBooking}
        stats={stats}
      />
    </main>
  )
}
import { redirect } from 'next/navigation';

// Booking now lives on the homepage (one page, scroll to book).
// This old separate page sends visitors back to the booking section.
export default function AppointmentPage() {
  redirect('/#book');
}

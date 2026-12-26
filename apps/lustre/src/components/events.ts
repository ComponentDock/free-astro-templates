/**
 * The one wiring between the Navbar island (publisher) and the
 * AppointmentPanel island (subscriber). Neither imports the other — the
 * event name lives here so both ends share a single literal and the panel's
 * test can dispatch the same event the navbar publishes.
 */
export const BOOK_EVENT = 'lustre:book'

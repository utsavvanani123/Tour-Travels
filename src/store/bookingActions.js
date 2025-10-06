import { BOOKINGCOUNT } from "./actions";

export const setBookingCount = (bookings = []) => ({
  type: BOOKINGCOUNT,
  payload: {
    bookings,
    count: Array.isArray(bookings) ? bookings.length : 0,
  },
});
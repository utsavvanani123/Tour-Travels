import api from "../../api/axios";

// User: create a booking (pending)
export const createBooking = async (packageId, members, options = {}) => {
  // members: array of {name, age, email, bloodGroup, address}
  const { startDate, endDate, durationDays, travelMode } = options;
  const res = await api.post("/bookings", { packageId, members, startDate, endDate, durationDays, travelMode });
  return res.data;
};

export const deleteMyBooking = async (id) => {
  const res = await api.delete(`/bookings/my/${id}`);
  return res.data;
};

// User: list own bookings
export const getMyBookings = async () => {
  const res = await api.get("/bookings/my");
  return res.data;
};

// Admin: list all
export const getAllBookings = async () => {
  const res = await api.get("/bookings");
  return res.data;
};

// Admin: update status
export const updateBookingStatus = async (id, status) => {
  const res = await api.put(`/bookings/${id}/status`, { status });
  return res.data;
};

// Admin: delete booking
export const deleteBooking = async (id) => {
  const res = await api.delete(`/bookings/${id}`);
  return res.data;
};

// User: update members (replace entire array)
export const updateMyBookingMembers = async (id, members) => {
  const res = await api.patch(`/bookings/my/${id}/members`, { members });
  return res.data;
};
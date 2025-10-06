import { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { getMyBookings, deleteMyBooking } from "../../containers/Booking/action";
import { setBookingCount } from "../../store/bookingActions";

export default function Bookings() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getMyBookings();
      const normalized = Array.isArray(data) ? data : [];
      setList(normalized);
      dispatch(setBookingCount(normalized));
    } catch (e) {
      console.error(e);
      setList([]);
      dispatch(setBookingCount([]));
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  useEffect(() => {
    load();
  }, [dispatch, load]);

  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6">My Bookings</h2>
      {loading ? (
        <div>Loading...</div>
      ) : list.length === 0 ? (
        <div>No bookings yet.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Package</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price (per person)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Members</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {list.map((b) => (
                <tr key={b._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{b.package?.title}
                    <div className="text-xs text-gray-500">
                      {b.startDate ? new Date(b.startDate).toLocaleDateString() : '-'} → {b.endDate ? new Date(b.endDate).toLocaleDateString() : '-'}
                      <span className="ml-2">({b.durationDays ?? '-' } days)</span>
                      <span className="ml-2">• Mode: {b.travelMode ?? '-'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">₹{b.price ?? b.package?.price}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{Array.isArray(b.members) ? b.members.length : (b.members ?? 0)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">₹{b.totalAmount ?? ((b.price ?? b.package?.price) * (Array.isArray(b.members) ? b.members.length : (b.members ?? 1)))}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 py-1 rounded text-white ${b.status === 'success' ? 'bg-green-600' : b.status === 'failed' ? 'bg-red-600' : 'bg-yellow-600'}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{new Date(b.createdAt).toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button
                      onClick={async () => {
                        if (window.confirm('Delete booking?')) {
                          try {
                            await deleteMyBooking(b._id);
                            await load();
                          } catch (e) {
                            alert('Delete failed');
                          }
                        }
                      }}
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
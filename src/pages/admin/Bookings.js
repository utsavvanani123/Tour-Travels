import { useEffect, useState } from "react";
import AdminSidebar from "./AdminSidebar";
import { getAllBookings, updateBookingStatus, deleteBooking } from "../../containers/Booking/action";
import toast, { Toaster } from "react-hot-toast";

export default function AdminBookings() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getAllBookings();
      setList(data);
    } catch (e) {
      toast.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleStatus = async (id, status) => {
    try {
      await updateBookingStatus(id, status);
      toast.success("Status updated");
      load();
    } catch (e) {
      toast.error("Update failed");
    }
  };

  const statusOptions = [
    { value: "pending", label: "Pending" },
    { value: "success", label: "Success" },
    { value: "failed", label: "Failed" },
  ];

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-0 md:ml-72 p-6 bg-gray-100">
        <Toaster position="top-right" />

        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6 mt-4">
            <h2 className="text-2xl font-bold text-gray-800">Bookings</h2>
          </div>

          <div className="bg-white rounded-lg shadow">
            {loading ? (
              <div className="p-6 text-center text-gray-600">Loading...</div>
            ) : list.length === 0 ? (
              <div className="p-6 text-center text-gray-600">No bookings.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Package</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price (per person)</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Members</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {list.map((b) => (
                      <tr key={b._id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{b.user?.username} <span className="text-gray-500">({b.user?.email})</span></td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">{b.package?.title}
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
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <select
                            value={b.status}
                            onChange={(e) => handleStatus(b._id, e.target.value)}
                            className="border p-2 rounded mr-3"
                          >
                            {statusOptions.map((o) => (
                              <option key={o.value} value={o.value}>{o.label}</option>
                            ))}
                          </select>
                          <button
                            onClick={async () => {
                              if (window.confirm('Delete booking?')) {
                                try {
                                  await deleteBooking(b._id);
                                  toast.success('Deleted');
                                  load();
                                } catch (e) {
                                  toast.error('Delete failed');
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
        </div>
      </main>
    </div>
  );
}
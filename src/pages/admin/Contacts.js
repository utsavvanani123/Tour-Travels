import { useEffect, useState } from "react";
import AdminSidebar from "./AdminSidebar";
import { getContacts, deleteContact } from "../../containers/Contect/action";
import toast, { Toaster } from "react-hot-toast";

function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirm, setConfirm] = useState({ open: false, id: null });

  const loadContacts = async () => {
    setLoading(true);
    try {
      const { data } = await getContacts();
      setContacts(data || []);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || "Failed to fetch contacts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const askDelete = (id) => setConfirm({ open: true, id });

  const handleDelete = async () => {
    if (!confirm.id) return;
    try {
      await deleteContact(confirm.id);
      toast.success("Contact deleted");
      setContacts((prev) => prev.filter((c) => c._id !== confirm.id));
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || "Failed to delete contact");
    } finally {
      setConfirm({ open: false, id: null });
    }
  };

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />

      <main className="flex-1 ml-0 md:ml-72 p-6 bg-gray-100">
        <Toaster position="top-right" />

        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6 mt-4">
            <h2 className="text-2xl font-bold text-gray-800">Contact Requests</h2>
            <button
              onClick={loadContacts}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Refresh
            </button>
          </div>

          <div className="bg-white rounded-lg shadow">
            {loading ? (
              <div className="p-6 text-center text-gray-600">Loading...</div>
            ) : contacts.length === 0 ? (
              <div className="p-6 text-center text-gray-600">No contacts found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Message</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3" />
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {contacts.map((c) => (
                      <tr key={c._id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{c.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">{c.email}</td>
                        <td className="px-6 py-4 text-sm text-gray-700 max-w-xl break-words">{c.message}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(c.createdAt).toLocaleString()}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                          <button
                            onClick={() => askDelete(c._id)}
                            className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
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

      {/* Confirm Delete Modal */}
      {confirm.open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          {/* Backdrop with dark + blur */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setConfirm({ open: false, id: null })}
          />

          {/* Modal */}
          <div className="relative bg-white w-full max-w-md mx-4 rounded-lg shadow-xl p-6 z-[101]">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Delete Contact</h3>
            <p className="text-sm text-gray-600 mb-6">Are you sure you want to delete this contact message? This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirm({ open: false, id: null })}
                className="px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Contacts;
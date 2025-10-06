import { useEffect, useState } from "react";
import AdminSidebar from "./AdminSidebar";
import { getUsers, createUser } from "../../containers/Users/action";
import toast, { Toaster } from "react-hot-toast";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ username: "", email: "", password: "", role: "user" });

  const loadUsers = async () => {
    setLoading(true);
    try {
      const { data } = await getUsers();
      setUsers(data || []);
    } catch (err) {
      toast.error(err.response?.data?.msg || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCreate = async () => {
    try {
      await createUser(form);
      toast.success("User created");
      setShowCreate(false);
      setForm({ username: "", email: "", password: "", role: "user" });
      loadUsers();
    } catch (err) {
      toast.error(err.response?.data?.msg || "Failed to create user");
    }
  };

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-0 md:ml-72 p-6 bg-gray-100">
        <Toaster position="top-right" />

        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6 mt-4">
            <h2 className="text-2xl font-bold text-gray-800">Users</h2>
            <button
              onClick={() => setShowCreate(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Create User
            </button>
          </div>

          <div className="bg-white rounded-lg shadow">
            {loading ? (
              <div className="p-6 text-center text-gray-600">Loading...</div>
            ) : users.length === 0 ? (
              <div className="p-6 text-center text-gray-600">No users found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Username</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((u) => (
                      <tr key={u._id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{u.username}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">{u.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{u.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Create User Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowCreate(false)}
          />
          <div className="relative bg-white w-full max-w-md mx-4 rounded-lg shadow-xl p-6 z-[101]">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Create User</h3>
            <div className="space-y-3">
              {[
                { key: "username", label: "Username", type: "text" },
                { key: "email", label: "Email", type: "email" },
                { key: "password", label: "Password", type: "password" },
              ].map((f) => (
                <div key={f.key}>
                  <label className="block text-gray-700 mb-1 font-medium">{f.label}</label>
                  <input
                    type={f.type}
                    name={f.key}
                    value={form[f.key]}
                    onChange={handleChange}
                    className="w-full border p-2 rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
              ))}
              <div>
                <label className="block text-gray-700 mb-1 font-medium">Role</label>
                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="w-full border p-2 rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <button
                  onClick={() => setShowCreate(false)}
                  className="px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreate}
                  className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                >
                  Create
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
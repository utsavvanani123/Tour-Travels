import { useEffect, useState } from "react";
import AdminSidebar from "./AdminSidebar";
import { getPackages, deletePackage, updatePackage } from "../../containers/Packages/action";
import toast, { Toaster } from "react-hot-toast";
import { AiOutlineEdit, AiOutlineDelete, AiOutlinePlus } from "react-icons/ai";

function AdminPackagesCard() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDelete, setShowDelete] = useState(false);
  const [packageToDelete, setPackageToDelete] = useState(null);
  const [showEdit, setShowEdit] = useState(false);
  const [editPackage, setEditPackage] = useState(null);
  const [editImages, setEditImages] = useState([]);

  const fetchPackages = async () => {
    setLoading(true);
    try {
      const data = await getPackages();
      setPackages(data);
    } catch (err) {
      toast.error("Failed to fetch packages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleDelete = (pkg) => {
    setPackageToDelete(pkg);
    setShowDelete(true);
  };

  const confirmDelete = async () => {
    try {
      await deletePackage(packageToDelete._id);
      toast.success("Package deleted successfully!");
      setShowDelete(false);
      setPackageToDelete(null);
      fetchPackages();
    } catch (err) {
      toast.error("Failed to delete package");
    }
  };

  const handleEdit = (pkg) => {
    setEditPackage(pkg);
    setEditImages([]);
    setShowEdit(true);
  };

  const handleEditChange = (e) => {
    setEditPackage({ ...editPackage, [e.target.name]: e.target.value });
  };

  const handleEditImageChange = (e) => {
    setEditImages([...e.target.files]);
  };

  const saveEdit = async () => {
    try {
      const formData = new FormData();
      for (let key of ["title", "description", "price", "location", "durationDays"]) {
        formData.append(key, editPackage[key]);
      }
      editImages.forEach((img) => formData.append("images", img));

      await updatePackage(editPackage._id, formData);
      toast.success("Package updated successfully!");
      setShowEdit(false);
      setEditPackage(null);
      fetchPackages();
    } catch (err) {
      toast.error("Failed to update package");
    }
  };

  const redirectToAdd = () => {
    window.location.href = "/admin/add-package";
  };

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 ml-0 md:ml-72 p-6 bg-gray-100">
        <Toaster position="top-right" />

        <div className="flex justify-between items-center mt-10 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Packages</h2>
          <button
            onClick={redirectToAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center gap-2"
          >
            <AiOutlinePlus size={20} /> Add Package
          </button>
        </div>

        {loading ? (
          <p className="text-gray-500 text-center">Loading...</p>
        ) : packages.length === 0 ? (
          <p className="text-gray-500 text-center">No packages found.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg._id}
                className="bg-white rounded-lg shadow-md overflow-hidden relative group hover:shadow-xl transition-shadow"
              >
                {/* Image */}
                <div className="relative">
                  {pkg.images && pkg.images.length > 0 ? (
                <img
                  src={`http://localhost:5000/${pkg.images[0]}`}
                  alt={pkg.title}
                  className="h-56 w-full object-cover"
                />
              ) : (
                <div className="h-56 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">No Image</span>
                </div>
              )}

                  {/* Hover Buttons */}
                  <div className="absolute inset-0 flex justify-center items-center gap-2 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEdit(pkg)}
                      className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                      title="Edit"
                    >
                      <AiOutlineEdit size={20} />
                    </button>
                    <button
                      onClick={() => handleDelete(pkg)}
                      className="bg-red-600 text-white p-2 rounded hover:bg-red-700"
                      title="Delete"
                    >
                      <AiOutlineDelete size={20} />
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800">{pkg.title}</h3>
                  <p className="text-gray-600">${pkg.price}</p>
                  <p className="text-gray-600">{pkg.location}</p>
                  <p className="text-gray-600">{pkg.durationDays} days</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Delete Modal */}
        {showDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center">
            {/* Backdrop with dark + blur */}
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowDelete(false)}
            />

            {/* Modal */}
            <div className="relative bg-white w-full max-w-md mx-4 rounded-lg shadow-xl p-6 z-[101] text-center">
              <h3 className="text-lg font-bold mb-2">Delete Package</h3>
              <p className="mb-6 text-gray-700">
                You are about to delete <span className="font-semibold">{packageToDelete?.title}</span>. This action cannot be undone.
              </p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowDelete(false)}
                  className="px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Modal */}
        {showEdit && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center">
            {/* Backdrop with dark + blur */}
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowEdit(false)}
            />
            {/* Modal Card */}
            <div className="relative bg-white w-full max-w-lg mx-4 rounded-lg shadow-xl p-6 z-[101]">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Edit Package</h3>
              <div className="space-y-3">
                {["title", "price", "location", "durationDays", "description"].map((key) => (
                  <div key={key}>
                    <label className="block text-gray-700 mb-1 font-medium">
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                    </label>
                    <input
                      type={key === "price" || key === "durationDays" ? "number" : "text"}
                      name={key}
                      value={editPackage[key] || ""}
                      onChange={handleEditChange}
                      className="w-full border p-2 rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-gray-700 mb-1 font-medium">Images</label>
                  <input
                    type="file"
                    multiple
                    onChange={handleEditImageChange}
                    className="w-full"
                  />
                </div>
                <div className="flex justify-end gap-2 mt-4">
                  <button
                    onClick={() => setShowEdit(false)}
                    className="px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={saveEdit}
                    className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminPackagesCard;

import { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import { createPackage } from "../../containers/Packages/action";
import toast, { Toaster } from "react-hot-toast";

function AddPackage() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
    durationDays: "",
  });
  const [images, setImages] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // clear error
  };

  const handleImageChange = (e) => {
    setImages([...e.target.files]);
    setErrors({ ...errors, images: "" });
  };

  // validation
  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.price || form.price <= 0) newErrors.price = "Price must be greater than 0";
    if (form.durationDays && form.durationDays <= 0)
      newErrors.durationDays = "Duration must be greater than 0";
    if (images.length === 0) newErrors.images = "At least one image is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      for (let key in form) formData.append(key, form[key]);
      images.forEach((img) => formData.append("images", img));

      const res = await createPackage(formData);
      toast.success(res.msg || "Package created successfully!");
      setForm({
        title: "",
        description: "",
        price: "",
        location: "",
        durationDays: "",
      });
      setImages([]);
      setErrors({});
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || "Failed to add package");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />

      <main className="flex-1 ml-0 md:ml-72 p-6 bg-gray-100">
        <Toaster position="top-right" />
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Add New Package
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Title */}
            <div>
              <label className="block text-gray-700 mb-1 font-medium">Title*</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className={`w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                  errors.title ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-700 mb-1 font-medium">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                className="w-full border p-2 rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-gray-700 mb-1 font-medium">Price*</label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                className={`w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                  errors.price ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
            </div>

            {/* Location */}
            <div>
              <label className="block text-gray-700 mb-1 font-medium">Location</label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                className="w-full border p-2 rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Duration */}
            <div>
              <label className="block text-gray-700 mb-1 font-medium">Duration (Days)</label>
              <input
                type="number"
                name="durationDays"
                value={form.durationDays}
                onChange={handleChange}
                className={`w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                  errors.durationDays ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.durationDays && (
                <p className="text-red-500 text-sm mt-1">{errors.durationDays}</p>
              )}
            </div>

            {/* Images */}
            <div>
              <label className="block text-gray-700 mb-1 font-medium">Images*</label>
              <input
                type="file"
                multiple
                onChange={handleImageChange}
                className={`w-full ${
                  errors.images ? "border-red-500" : ""
                }`}
              />
              {errors.images && <p className="text-red-500 text-sm mt-1">{errors.images}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Adding..." : "Add Package"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default AddPackage;

import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPackage } from "../containers/Packages/action";

function PackageDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [packageData, setPackageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadPackage = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getPackage(id);
        setPackageData(data?.data || data);
      } catch (err) {
        if (!controller.signal.aborted) {
          console.error("failed to load package", err);
          setError("Unable to load this package right now.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadPackage();

    return () => controller.abort();
  }, [id]);

  const imageUrl = useMemo(() => {
    if (!packageData?.images?.length) {
      return null;
    }

    const base = process.env.REACT_APP_BASE_URL?.replace(/\/api$/, "") || "";
    return `${base}/${packageData.images[0]}`;
  }, [packageData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-gray-600 text-lg">Loading package details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <p className="text-red-500 text-lg font-semibold">{error}</p>
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          Go Back
        </button>
      </div>
    );
  }

  if (!packageData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <p className="text-gray-600 text-lg">Package not found.</p>
        <button
          onClick={() => navigate("/tour-travels")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          View All Packages
        </button>
      </div>
    );
  }

  return (
    <section className="container mx-auto px-4 py-10 mt-24">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
      >
        ← Back
      </button>
      <div className="bg-white shadow-xl rounded-3xl overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={packageData.title}
            className="w-full h-80 object-cover"
          />
        ) : (
          <div className="w-full h-80 bg-gray-100 flex items-center justify-center text-gray-400 text-xl">
            No Image Available
          </div>
        )}

        <div className="p-8 grid gap-8 md:grid-cols-[2fr_1fr]">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {packageData.title}
            </h1>
            <p className="text-gray-600 leading-relaxed mb-6">
              {packageData.description || "Experience a curated journey packed with unforgettable moments."}
            </p>

            {packageData.highlights?.length ? (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Highlights</h2>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  {packageData.highlights.map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {packageData.inclusions?.length ? (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Inclusions</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-600">
                  {packageData.inclusions.map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-blue-500">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {packageData.exclusions?.length ? (
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Exclusions</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-600">
                  {packageData.exclusions.map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-red-500">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <aside className="bg-gray-50 border border-gray-200 rounded-2xl p-6 h-fit">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Package Details</h2>
            <div className="space-y-3 text-gray-600">
              <div className="flex justify-between">
                <span className="font-medium">Duration</span>
                <span>{packageData.durationDays ? `${packageData.durationDays} days` : "NA"}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Price</span>
                <span className="text-green-600 font-semibold text-lg">
                  ₹{packageData.price ?? "NA"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Location</span>
                <span>{packageData.location || "On request"}</span>
              </div>
              <div>
                <span className="font-medium block mb-1">Activities</span>
                <p className="text-sm text-gray-500">
                  {packageData.activities?.length
                    ? packageData.activities.join(", ")
                    : "Perfect blend of adventure and leisure."}
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate(`/bookings?packageId=${packageData._id || packageData.id}`)}
              className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Book This Package
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default PackageDetail;
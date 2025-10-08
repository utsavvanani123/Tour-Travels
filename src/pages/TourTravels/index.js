import { useCallback, useEffect, useMemo, useState } from "react";
import { getPackages } from "../../containers/Packages/action";
import BookingModal from "../../components/BookingModal";

const defaultFilters = Object.freeze({
  title: "",
  location: "",
  minPrice: "",
  maxPrice: "",
  minDuration: "",
  maxDuration: "",
});

const DEFAULT_PRICE_LIMITS = Object.freeze({
  min: 0,
  max: 200000,
});

const DEFAULT_DURATION_LIMITS = Object.freeze({
  min: 0,
  max: 60,
});

const numericFilterKeys = new Set([
  "minPrice",
  "maxPrice",
  "minDuration",
  "maxDuration",
]);

function Packages() {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ ...defaultFilters });
  const [isApplyingFilters, setIsApplyingFilters] = useState(false);

  const priceRangeLabel = useMemo(() => {
    const { minPrice, maxPrice } = filters;
    if (!minPrice && !maxPrice) {
      return "Any price";
    }

    return `₹${minPrice || DEFAULT_PRICE_LIMITS.min} - ₹${
      maxPrice || DEFAULT_PRICE_LIMITS.max
    }`;
  }, [filters]);

  const durationRangeLabel = useMemo(() => {
    const { minDuration, maxDuration } = filters;
    if (!minDuration && !maxDuration) {
      return "Any duration";
    }

    return `${minDuration || DEFAULT_DURATION_LIMITS.min} - ${
      maxDuration || DEFAULT_DURATION_LIMITS.max
    } days`;
  }, [filters]);

  const fetchAndSetPackages = useCallback(async (requestPayload = {}) => {
    try {
      setLoading(true);
      setError("");

      const data = await getPackages(requestPayload);

      const parsedTours = Array.isArray(data)
        ? data
        : Array.isArray(data?.packages)
        ? data.packages
        : Array.isArray(data?.data)
        ? data.data
        : [];

      if (parsedTours.length === 0 && !Array.isArray(data)) {
        setError("No packages available right now.");
      }

      setTours(parsedTours);
    } catch (err) {
      console.error("Failed to load packages", err);
      setError("Unable to load tour packages. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAndSetPackages();
  }, [fetchAndSetPackages]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleApplyFilters = async (event) => {
    event.preventDefault();
    setIsApplyingFilters(true);

    try {
      const cleanedFilters = Object.entries(filters).reduce(
        (accumulator, [key, value]) => {
          if (value !== undefined && value !== null && value !== "") {
            accumulator[key] = numericFilterKeys.has(key)
              ? Number(value)
              : value;
          }
          return accumulator;
        },
        {}
      );
      await fetchAndSetPackages({ filter: cleanedFilters });
    } finally {
      setIsApplyingFilters(false);
    }
  };

  const handleResetFilters = async () => {
    setFilters({ ...defaultFilters });
    await fetchAndSetPackages();
  };

  const [modalOpen, setModalOpen] = useState(false);
  const [activePkg, setActivePkg] = useState(null);
  const handleBuy = (id, price, title, durationDays) => {
    setActivePkg({ id, price, title, durationDays });
    setModalOpen(true);
  };

  const renderStatusMessage = () => {
    if (loading) {
      return <p className="text-center text-gray-500">Loading packages...</p>;
    }

    if (error) {
      return <p className="text-center text-red-500">{error}</p>;
    }

    if (tours.length === 0) {
      return <p className="text-center text-gray-500">No packages found.</p>;
    }

    return null;
  };

  const statusMessage = renderStatusMessage();
  const assetBaseUrl =
    process.env.REACT_APP_BASE_URL?.replace(/\/api$/, "") ?? "";

  return (
    <div className="container mx-auto px-4 py-8 mt-20">
      <h2 className="text-3xl font-bold text-blue-600 mb-8 text-center">
        ✈️ Explore Our Tour Packages
      </h2>

      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="bg-white rounded-2xl shadow-lg p-6 space-y-6 w-full lg:w-72 lg:shrink-0">
          <div>
            <h3 className="text-xl font-semibold text-blue-700 mb-1">
              Filter packages
            </h3>
            <p className="text-sm text-gray-500">
              Adjust any of the filters below and click apply to refine results.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleApplyFilters}>
            <label className="block">
              <span className="block text-sm font-medium text-gray-600 mb-1">
                Package title
              </span>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9 3.5a5.5 5.5 0 104.473 8.902l3.163 3.162a.75.75 0 101.06-1.06l-3.162-3.163A5.5 5.5 0 009 3.5zm-4 5.5a4 4 0 118 0 4 4 0 01-8 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                <select
                  className="w-full appearance-none rounded-lg border border-gray-200 pl-10 pr-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                  name="title"
                  value={filters.title ?? ""}
                  onChange={handleFilterChange}
                >
                  <option value="">Select package</option>
                  {tours.map((tour) => (
                    <option key={tour._id || tour.id} value={tour.title}>
                      {tour.title}
                    </option>
                  ))}
                </select>
              </div>
            </label>

            <label className="block">
              <span className="block text-sm font-medium text-gray-600 mb-1">
                Price range
              </span>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <input
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                    type="number"
                    name="minPrice"
                    min={DEFAULT_PRICE_LIMITS.min}
                    max={DEFAULT_PRICE_LIMITS.max}
                    value={filters.minPrice ?? ""}
                    placeholder={`₹${DEFAULT_PRICE_LIMITS.min}`}
                    onChange={handleFilterChange}
                  />
                </div>
                <span className="text-gray-400">to</span>
                <div className="flex-1">
                  <input
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                    type="number"
                    name="maxPrice"
                    min={DEFAULT_PRICE_LIMITS.min}
                    max={DEFAULT_PRICE_LIMITS.max}
                    value={filters.maxPrice ?? ""}
                    placeholder={`₹${DEFAULT_PRICE_LIMITS.max}`}
                    onChange={handleFilterChange}
                  />
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-1">{priceRangeLabel}</p>
            </label>

            <label className="block">
              <span className="block text-sm font-medium text-gray-600 mb-1">
                Duration (days)
              </span>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <input
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                    type="number"
                    name="minDuration"
                    min={DEFAULT_DURATION_LIMITS.min}
                    max={DEFAULT_DURATION_LIMITS.max}
                    value={filters.minDuration ?? ""}
                    placeholder={`${DEFAULT_DURATION_LIMITS.min}`}
                    onChange={handleFilterChange}
                  />
                </div>
                <span className="text-gray-400">to</span>
                <div className="flex-1">
                  <input
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition"
                    type="number"
                    name="maxDuration"
                    min={DEFAULT_DURATION_LIMITS.min}
                    max={DEFAULT_DURATION_LIMITS.max}
                    value={filters.maxDuration ?? ""}
                    placeholder={`${DEFAULT_DURATION_LIMITS.max}`}
                    onChange={handleFilterChange}
                  />
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-1">{durationRangeLabel}</p>
            </label>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={isApplyingFilters}
              >
                {isApplyingFilters ? "Applying..." : "Apply filters"}
              </button>
              <button
                type="button"
                className="flex-1 border border-gray-200 text-gray-600 font-medium py-2 rounded-lg hover:bg-gray-50 transition"
                onClick={handleResetFilters}
                disabled={isApplyingFilters}
              >
                Reset
              </button>
            </div>
          </form>
        </aside>

        <div className="flex-1">
          {statusMessage ? (
            statusMessage
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {tours.map((tour) => (
                <div
                  key={tour._id || tour.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
                >
                  {tour.images && tour.images.length > 0 ? (
                    <img
                      src={`${assetBaseUrl}/${tour.images[0]}`}
                      alt={tour.title}
                      className="h-56 w-full object-cover"
                    />
                  ) : (
                    <div className="h-56 bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-500">No Image</span>
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-semibold text-blue-700 mb-2">
                      {tour.title}
                    </h3>
                    <p className="text-gray-600 mb-4 flex-1">
                      {tour.description}
                    </p>
                    <div className="flex justify-between items-center mt-auto">
                      <span className="text-lg font-bold text-green-600">
                        ₹{tour.price}
                      </span>
                      {tour.durationDays && (
                        <span className="text-sm text-gray-600">
                          {tour.durationDays} days
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() =>
                          handleBuy(
                            tour._id || tour.id,
                            tour.price,
                            tour.title,
                            tour.durationDays
                          )
                        }
                        className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                      >
                        🛒 Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <BookingModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        pkg={activePkg}
        onCreated={() => {
          setModalOpen(false);
        }}
      />
    </div>
  );
}

export default Packages;

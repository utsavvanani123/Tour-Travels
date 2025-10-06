import { useEffect, useState } from "react";
import { getPackages } from "../../containers/Packages/action";
import BookingModal from "../../components/BookingModal";

function Packages() {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getPackages();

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
    };

    fetchPackages();
  }, []);
  // Open booking modal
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

  return (
    <div className="container mx-auto px-4 py-8 mt-20">
      <h2 className="text-3xl font-bold text-blue-600 mb-8 text-center">
        ✈️ Explore Our Tour Packages
      </h2>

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
                  src={`${process.env.REACT_APP_BASE_URL?.replace(/\/api$/, "")}/${tour.images[0]}`}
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
                <p className="text-gray-600 mb-4 flex-1">{tour.description}</p>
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
      {/* Booking Modal */}
      <BookingModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        pkg={activePkg}
        onCreated={() => {
          // optional: could reload My Bookings in context; for now just close
          setModalOpen(false);
        }}
      />
    </div>
  );
}

export default Packages;

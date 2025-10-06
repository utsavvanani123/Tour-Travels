import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserRole } from "../utility/auth";
import { logout } from "../store/userActions";
import { FaRegCalendarAlt, FaSearch } from "react-icons/fa";

function Navbar() {
  const dispatch = useDispatch();
  const { isLoggedIn, user } = useSelector((state) => state.user);
  const bookingCount = useSelector((state) => state.booking?.count ?? 0);
  console.log(bookingCount)
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const role = getUserRole();
  const token = localStorage.getItem("token");
  const currentUser = user || JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    dispatch(logout());
    setDropdownOpen(false);
    setMenuOpen(false);
    navigate("/login");
  };

  const userInitial = currentUser?.username?.[0]?.toUpperCase() || "U";
  const isUser = role === "user";

  const renderDropdownContent = (isMobile = false) => (
    <div
      className={`absolute right-0 mt-3 ${
        isMobile ? "w-44" : "w-48"
      } bg-white border rounded-lg shadow-lg overflow-hidden animate-fadeIn z-50`}
    >
      {token ? (
        <>
          <div className="p-3 bg-gray-100 border-b">
            <p className="text-gray-700 font-semibold">{user?.username}</p>
            <p className="text-xs text-gray-500">{user?.email}</p>
          </div>
          <Link
            to="/profile"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
            onClick={() => {
              setDropdownOpen(false);
              if (isMobile) setMenuOpen(false);
            }}
          >
            👤 Profile
          </Link>
          <button
            onClick={handleLogout}
            className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-100 transition"
          >
            🚪 Logout
          </button>
        </>
      ) : (
        <>
          <div className="p-3 bg-gray-100 border-b">
            <p className="text-gray-700 font-semibold">Welcome</p>
            <p className="text-xs text-gray-500">Please sign in</p>
          </div>
          <Link
            to="/login"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
            onClick={() => {
              setDropdownOpen(false);
              if (isMobile) setMenuOpen(false);
            }}
          >
            🔐 Login
          </Link>
          <Link
            to="/signup"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
            onClick={() => {
              setDropdownOpen(false);
              if (isMobile) setMenuOpen(false);
            }}
          >
            📝 Signup
          </Link>
        </>
      )}
    </div>
  );

  return (
    <nav className="bg-gray-100 shadow-md w-full z-50 fixed top-0 left-0 h-auto md:h-24">
      <div className="container mx-auto h-full px-4">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between py-3 md:py-0 md:h-full">
            {/* Logo */}
            <Link
              to="/"
              className="text-2xl font-extrabold text-gray-800 hover:text-gray-600 transition-colors"
            >
              ✈️ Tour & Travels
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6 items-center">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tours..."
                  className="w-64 py-2 pl-10 pr-4 text-lg font-semibold rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>

              <Link
                to="/tour-travels"
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
              >
                Tour & Travels
              </Link>
              <Link
                to="/about"
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
              >
                About
              </Link>
              {isUser && (
                <>
                  <Link
                    to="/contact"
                    className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
                  >
                    Contact
                  </Link>
                  <Link
                    to="/bookings"
                    className="relative flex items-center text-gray-700 hover:text-gray-900 font-medium transition-colors"
                  >
                    <FaRegCalendarAlt className="mr-2 h-6 w-6" />
                    {/* <span>My Bookings</span> */}
                    {bookingCount > 0 && (
                      <span className="absolute -top-2 -right-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-600 rounded-full">
                        {bookingCount}
                      </span>
                    )}
                  </Link>
                </>
              )}
              {role === "admin" && (
                <Link
                  to="/admin/dashboard"
                  className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
                >
                  Admin
                </Link>
              )}

              {/* Avatar */}
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="w-10 h-10 rounded-full bg-gray-400 text-gray-800 flex items-center justify-center font-bold border-2 border-gray-300 hover:scale-105 transition-transform"
                >
                  {userInitial}
                </button>

                {dropdownOpen && renderDropdownContent(false)}
              </div>
            </div>

            {/* Mobile Icons */}
            <div className="md:hidden flex items-center gap-3">
              {isUser && (
                <Link
                  to="/bookings"
                  aria-label="My Bookings"
                  className="relative flex items-center justify-center text-gray-700 hover:text-gray-900 transition"
                  onClick={() => {
                    setMenuOpen(false);
                    setDropdownOpen(false);
                  }}
                >
                  <FaRegCalendarAlt className="h-7 w-7" />
                  {bookingCount > 0 && (
                    <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white bg-red-600 rounded-full">
                      {bookingCount}
                    </span>
                  )}
                </Link>
              )}

              <div className="relative">
                <button
                  onClick={() => {
                    setDropdownOpen((prev) => !prev);
                    setMenuOpen(false);
                  }}
                  className="w-9 h-9 rounded-full bg-gray-400 text-gray-800 flex items-center justify-center font-bold border-2 border-gray-300 hover:scale-105 transition-transform"
                  aria-label="Profile"
                >
                  {userInitial}
                </button>
                {dropdownOpen && renderDropdownContent(true)}
              </div>

              <button
                className="md:hidden flex items-center text-gray-800 focus:outline-none"
                onClick={() => {
                  setMenuOpen((prev) => !prev);
                  setDropdownOpen(false);
                }}
                aria-label="Toggle Menu"
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={
                      menuOpen
                        ? "M6 18L18 6M6 6l12 12"
                        : "M4 6h16M4 12h16M4 18h16"
                    }
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-3 flex justify-center">
            <div className="relative w-11/12 max-w-xs">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tours..."
                className="w-full py-2 pl-9 pr-3 text-sm font-semibold rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-100 border-t border-gray-200 shadow-lg animate-slideDown">
          <div className="flex flex-col items-center space-y-3 py-4">
            <Link
              to="/tour-travels"
              className="text-gray-700 hover:text-gray-900 font-medium"
              onClick={() => setMenuOpen(false)}
            >
              Tour & Travels
            </Link>
            <Link
              to="/about"
              className="text-gray-700 hover:text-gray-900 font-medium"
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
            {isUser && (
              <>
                <Link
                  to="/contact"
                  className="text-gray-700 hover:text-gray-900 font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  Contact
                </Link>
                {/* <Link
                  to="/bookings"
                  className="flex items-center gap-2 text-gray-700 hover:text-gray-900 font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  <FaRegCalendarAlt className="h-5 w-5" />
                  <span>My Bookings</span>
                  {bookingCount > 0 && (
                    <span className="inline-flex items-center justify-center px-2 py-0.5 text-xs font-semibold text-white bg-red-600 rounded-full">
                      {bookingCount}
                    </span>
                  )}
                </Link> */}
              </>
            )}
            {role === "admin" && (
              <Link
                to="/admin/dashboard"
                className="text-gray-700 hover:text-gray-900 font-medium"
                onClick={() => setMenuOpen(false)}
              >
                Admin
              </Link>
            )}
            {token ? (
              <>
                <Link
                  to="/profile"
                  className="text-gray-700 hover:text-gray-900 font-medium"
                  onClick={() => {
                    setMenuOpen(false);
                    setDropdownOpen(false);
                  }}
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-red-600 hover:text-red-800 font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/signup"
                  className="text-gray-700 hover:text-gray-900 font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  Signup
                </Link>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-gray-900 font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

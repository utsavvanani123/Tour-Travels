import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import TourTravels from "./pages/TourTravels";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Login from "./pages/auth/Login/index";
import Register from "./pages/auth/Register/index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdminRoute from "./routes/AdminRoute";
import UserRoute from "./routes/UserRoute";
import Profile from "./pages/Profile";
import Bookings from "./pages/Booking/index";
import AddPackage from "./pages/admin/AddPackage";
import Package from "./pages/admin/Packages";
import Contacts from "./pages/admin/Contacts";
import Users from "./pages/admin/Users";
import AdminBookings from "./pages/admin/Bookings";
import Footer from "./components/Footer";
function App() {
  return (
    <Router>
      {/* Navbar Fixed */}
      <Navbar />

      {/* Main Content */}
      <div className="pt-20 min-h-screen bg-gray-50 transition-all duration-300">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<TourTravels />} />
          <Route path="/tour-travels" element={<TourTravels />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Register />} />
          {/* User Protected Routes */}
          <Route
            path="/profile"
            element={
              <UserRoute>
                <Profile />
              </UserRoute>
            }
          />
          <Route
            path="/bookings"
            element={
              <UserRoute>
                <Bookings />
              </UserRoute>
            }
          />

          {/* Admin Protected Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/add-package"
            element={
              <AdminRoute>
                <AddPackage />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/packages"
            element={
              <AdminRoute>
                <Package />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/contacts"
            element={
              <AdminRoute>
                <Contacts />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <AdminRoute>
                <Users />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/bookings"
            element={
              <AdminRoute>
                <AdminBookings />
              </AdminRoute>
            }
          />

          {/* Catch All */}
          <Route
            path="*"
            element={
              <div className="flex items-center justify-center min-h-[60vh]">
                <h2 className="text-3xl font-bold text-gray-600">
                  404 | Page Not Found
                </h2>
              </div>
            }
          />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;

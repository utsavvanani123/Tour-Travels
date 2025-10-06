import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  AiOutlineDashboard,
  AiOutlineUser,
  AiOutlinePlusCircle,
  AiOutlineAppstore,
  AiOutlinePhone,
  AiOutlineLogout,
} from "react-icons/ai";

function AdminSidebar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const links = [
    { name: "Dashboard", icon: <AiOutlineDashboard size={26} />, path: "/admin/dashboard" },
    { name: "Users", icon: <AiOutlineUser size={26} />, path: "/admin/users" },
    { name: "Add Package", icon: <AiOutlinePlusCircle size={26} />, path: "/admin/add-package" },
    { name: "Packages", icon: <AiOutlineAppstore size={26} />, path: "/admin/packages" },
    { name: "Bookings", icon: <AiOutlineAppstore size={26} />, path: "/admin/bookings" },
    { name: "Contact", icon: <AiOutlinePhone size={26} />, path: "/admin/contacts" },
  ];

  return (
    <>
      <button
        className="md:hidden fixed top-16 left-4 z-50 bg-gray-600 text-white p-2 rounded shadow-md hover:bg-gray-500 transition"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      <aside
        className={`bg-gray-100 text-gray-800 fixed top-16 left-0 min-h-screen w-72 z-30 transition-transform duration-300 flex flex-col justify-between border-r border-gray-300 ${
          open ? "translate-x-0" : "-translate-x-72 md:translate-x-0"
        } overflow-y-auto`}
      >
        {/* Links */}
        <nav className="flex flex-col py-10 space-y-4 px-6">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-4 px-4 py-3 rounded transition-colors font-medium hover:bg-gray-200 ${
                location.pathname === link.path ? "bg-gray-200" : ""
              }`}
            >
              <span className="text-gray-700">{link.icon}</span>
              <span className="text-lg font-semibold">{link.name}</span>
            </Link>
          ))}
        </nav>

        {/* Logout Button at Bottom */}
        <div className="px-6 pb-20 mt-auto">
          <button
            onClick={handleLogout}
            className="w-full bg-gray-400 hover:bg-gray-500 text-white px-4 py-3 rounded-lg font-semibold shadow-md transition flex items-center justify-center gap-3 text-lg"
          >
            <AiOutlineLogout size={26} /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default AdminSidebar;

import { useEffect, useState } from "react";
import axios from "../../api/axios";
import AdminSidebar from "./AdminSidebar";
import { AiOutlineUser, AiOutlineAppstore, AiOutlinePhone } from "react-icons/ai";

function AdminDashboard() {
  const [counts, setCounts] = useState({ users: 0, packages: 0, contacts: 0 });

  useEffect(() => {
    axios.get("/auth/dashboard")
      .then((res) => {
        if (res.data.user.role !== "admin") {
          window.location.href = "/tour-travels";
        }
      })
      .catch(() => window.location.href = "/login");
  }, []);

  useEffect(() => {
    // Fetch counts for users, packages, contacts
    const fetchCounts = async () => {
      try {
        const [usersRes, packagesRes, contactsRes] = await Promise.all([
          axios.get("/users"),      // admin protected (via /api/users)
          axios.post("/packages"),    // public list
          axios.get("/contacts"),    // admin protected
        ]);
        setCounts({
          users: usersRes.data?.length || 0,
          packages: packagesRes.data?.length || 0,
          contacts: contactsRes.data?.length || 0,
        });
      } catch (e) {
        // safe fallback on error
        setCounts({ users: 0, packages: 0, contacts: 0 });
      }
    };
    fetchCounts();
  }, []);

  const cards = [
    {
      title: "Users",
      count: counts.users,
      icon: <AiOutlineUser size={36} />,
      desc: "Manage registered users.",
      link: "/admin/users",
      bg: "bg-blue-100",
      hover: "hover:bg-blue-200"
    },
    {
      title: "Packages",
      count: counts.packages,
      icon: <AiOutlineAppstore size={36} />,
      desc: "Manage travel packages.",
      link: "/admin/packages",
      bg: "bg-green-100",
      hover: "hover:bg-green-200"
    },
    {
      title: "Contacts",
      count: counts.contacts,
      icon: <AiOutlinePhone size={36} />,
      desc: "View user messages.",
      link: "/admin/contacts",
      bg: "bg-yellow-100",
      hover: "hover:bg-yellow-200"
    },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="fixed top-16 left-0 h-[calc(100vh-4rem)] md:w-72 w-0 overflow-y-auto z-30 border-r border-gray-300">
        <AdminSidebar />
      </div>

      {/* Main content */}
      <main className="flex-1 ml-0 md:ml-72 pt-16 p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Cards */}
          <div className="grid gap-7 md:grid-cols-3">
            {cards.map((card) => (
              <a
                key={card.title}
                href={card.link}
                className={`flex flex-col items-center justify-center p-6 rounded-lg shadow-md transition transform hover:scale-105 ${card.bg} ${card.hover}`}
              >
                <div className="mb-2 text-gray-700">{card.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800">{card.title}</h3>
                <div className="text-3xl font-extrabold text-gray-800 my-1">{card.count}</div>
                <p className="text-gray-600 text-center">{card.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;

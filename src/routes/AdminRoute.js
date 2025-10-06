import { Navigate } from "react-router-dom";
import { getUserRole } from "../utility/auth";

export default function AdminRoute({ children }) {
  const token = localStorage.getItem("token");
  const role = getUserRole();

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (role !== "admin") {
    return <Navigate to="/" />;
  }

  return children;
}

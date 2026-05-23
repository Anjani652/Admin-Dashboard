import { NavLink } from "react-router-dom";
import { FiGrid, FiUsers, FiSettings } from "react-icons/fi";

const link = ({ isActive }) =>
  `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
    isActive ? "bg-white text-blue-600 font-bold" : "text-white/80 hover:bg-white/10"
  }`;

export default function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-gradient-to-b from-blue-900 to-blue-700 text-white p-5">
      <h1 className="text-2xl font-bold mb-10">Admin Panel</h1>

      <nav className="flex flex-col gap-2">
        <NavLink to="/" className={link}>
          <FiGrid /> Dashboard
        </NavLink>
        <NavLink to="/users" className={link}>
          <FiUsers /> Users
        </NavLink>
        <NavLink to="/settings" className={link}>
          <FiSettings /> Settings
        </NavLink>
      </nav>
    </div>
  );
}
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiSettings, FiLogOut, FiUser, FiChevronDown } from "react-icons/fi";

function AdminNavbar({ setSidebarOpen }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="h-16 bg-white shadow flex items-center px-4 md:px-6 sticky top-0 z-50">

      {/* Sidebar Toggle */}
      <button
        onClick={() => setSidebarOpen(prev => !prev)}
        className="md:hidden text-2xl text-gray-700"
        aria-label="Toggle Sidebar"
      >
        ☰
      </button>

      {/* Title */}
      <h1 className="flex-1 text-center md:text-left text-lg md:text-xl font-semibold">
        Admin Dashboard
      </h1>

      {/* Profile */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setOpen(prev => !prev)}
          className="flex items-center gap-2 focus:outline-none hover:bg-gray-100 px-2 py-1 rounded"
        >
          {/* Name */}
          <span className="hidden sm:block text-sm font-medium text-gray-700">
            Dilip Kumar
          </span>

          {/* Avatar */}
          <img
            src="https://i.pravatar.cc/40"
            className="w-9 h-9 rounded-full border"
            alt="User"
          />

          {/* Arrow */}
          <FiChevronDown
            className={`text-gray-600 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Dropdown */}
        {open && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded shadow-lg border z-50">

            <div className="px-4 py-3 border-b">
              <p className="text-sm font-medium">Dilip Kumar</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>

            <button
              onClick={() => {
                navigate("/dashboard/profile");
                setOpen(false);
              }}
              className="flex items-center gap-3 w-full px-4 py-2 text-sm hover:bg-gray-100 transition"
            >
              <FiUser />
              Profile
            </button>

            <button
              onClick={() => {
                navigate("/dashboard/settings");
                setOpen(false);
              }}
              className="flex items-center gap-3 w-full px-4 py-2 text-sm hover:bg-gray-100 transition"
            >
              <FiSettings />
              Settings
            </button>

            <button
              onClick={() => {
                // clear auth here
                navigate("/login");
              }}
              className="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
            >
              <FiLogOut />
              Logout
            </button>

          </div>
        )}
      </div>
    </header>
  );
}

export default AdminNavbar;

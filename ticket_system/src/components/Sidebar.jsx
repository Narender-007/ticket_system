import { NavLink } from "react-router-dom";

const linkClasses = ({ isActive }) =>
  `block px-3 py-2 rounded transition
   ${
     isActive
       ? "bg-gray-500 text-white font-semibold"
       : "text-gray-800 hover:bg-gray-400 hover:text-black"
   }`;

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          fixed md:static z-50
          w-64 bg-gray-300 h-full p-5
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <h2 className="text-2xl font-bold mb-6">🎟️ Tickets</h2>

        <nav className="space-y-2">

          {/* ✅ ONLY dashboard */}
          <NavLink to="/dashboard" end className={linkClasses}>
            Dashboard
          </NavLink>

          <NavLink to="/dashboard/new-ticket" className={linkClasses}>
            New Ticket
          </NavLink>

          <NavLink to="/dashboard/ticket-list" className={linkClasses}>
            Ticket List
          </NavLink>

          <NavLink to="/admin" className={linkClasses}>
            Admin
          </NavLink>

          <NavLink to="/dashboard/change-password" className={linkClasses}>
            Change Password
          </NavLink>

          <NavLink to="/dashboard/profile" className={linkClasses}>
            Profile
          </NavLink>

        </nav>
      </aside>
    </>
  );
}

export default Sidebar;

import { NavLink } from "react-router-dom";

const linkClasses = ({ isActive }) =>
    `block px-3 py-2 rounded transition
   ${isActive
        ? "bg-blue-400 text-white font-semibold"
        : "text-black hover:bg-blue-400 hover:text-black"
    }`;

function AdminSidebar({ sidebarOpen, setSidebarOpen }) {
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
          w-64 bg-blue-200 h-full p-5
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
            >
                <h2 className="text-2xl font-bold mb-6 text-center">Admin</h2>

                <nav className="space-y-2">

                    <NavLink to="/dashboard" end className={linkClasses}>
                        Dashboard
                    </NavLink>
                    <NavLink to="/admin/ticket-categories" end className={linkClasses}>
                        Categories
                    </NavLink>

                    <NavLink to="/admin/ticket-subcategories" end className={linkClasses}>
                        Sub Categories
                    </NavLink>

                    <NavLink to="/admin/ticket-channels" end className={linkClasses}>
                        Channels
                    </NavLink>

                    <NavLink to="/admin/ticket-subchannels" end className={linkClasses}>
                        Sub Channels
                    </NavLink>

                </nav>
            </aside>
        </>
    );
}

export default AdminSidebar;

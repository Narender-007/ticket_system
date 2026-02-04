// import { useState } from "react";
// import Navbar from "../components/Navbar";
// import Sidebar from "../components/Sidebar";
// import { Outlet } from "react-router-dom";

// function DashboardLayout() {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div className="h-screen flex overflow-hidden">

//       {/* Sidebar */}
//       <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

//       {/* Main Content */}
//       <div className="flex-1 flex flex-col">

//         {/* Navbar */}
//         <Navbar setSidebarOpen={setSidebarOpen} />

//         {/* Page Content */}
//         <main className="flex-1 overflow-y-auto bg-gray-100 px-4 py-6 md:px-8">
//           <Outlet />
//         </main>

//       </div>
//     </div>
//   );
// }

// export default DashboardLayout;



import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen flex bg-gray-100">

      {/* Sidebar */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Navbar */}
        <Navbar setSidebarOpen={setSidebarOpen} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto px-4 py-4 md:px-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default DashboardLayout;



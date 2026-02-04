import { useRoutes, Navigate } from "react-router-dom";

/* Auth pages */
import Login from "./pages/Login";
import Signup from "./pages/Signup";

/* Layout */
import DashboardLayout from "./layouts/DashboardLayout";

/* Dashboard pages */
import DashboardHome from "./pages/DashboardHome";
import RaiseTicket from "./pages/RaiseTicket";
import TicketList from "./pages/TicketList";
import TicketMasters from "./pages/TicketMasters";
import ChangePassword from "./pages/ChangePassword";
import Profile from "./pages/Profile";
import AdminDashboardLayout from "./layouts/AdminDashboardLayout";
import TicketCategories from './Admin/TicketCategories';
import TicketSubCategories from './Admin/TicketSubCategories';
import TicketChannels from './Admin/TicketChannels';
import TicketSubChannels from './Admin/TicketSubChannels';


export default function AppRouter() {
  const routes = useRoutes([
    /* Default redirect */
    {
      path: "/",
      element: <Navigate to="/login" />,
    },

    /* Auth Routes (NO sidebar/navbar) */
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/signup",
      element: <Signup />,
    },

    /* Dashboard Routes (WITH sidebar/navbar) */
    {
      path: "/dashboard",
      element: <DashboardLayout />,
      children: [
        { index: true, element: <DashboardHome /> },
        { path: "new-ticket", element: <RaiseTicket /> },
        { path: "ticket-list", element: <TicketList /> },
        { path: "ticket-masters", element: <TicketMasters /> },
        { path: "change-password", element: <ChangePassword /> },
        { path: "profile", element: <Profile /> },
      ],
    },
    {
        path: "/admin",
        element: <AdminDashboardLayout />,
        children: [
          { path: "ticket-categories", element: <TicketCategories /> },
          { path: "ticket-subcategories", element: <TicketSubCategories /> },
          { path: "ticket-channels", element: <TicketChannels /> },
          { path: "ticket-subchannels", element: <TicketSubChannels /> },

        ],
      },

    /* Fallback */
    {
      path: "*",
      element: <Navigate to="/login" />,
    },
  ]);

  return routes;
}

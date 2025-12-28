import { createBrowserRouter } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import TicketList from "./pages/TicketList";
import TicketDetails from "./pages/TicketDetails";
import CreateTicket from "./pages/CreateTicket";
import NotFound from "./pages/NotFound";
import PrivateRoute from "./components/PrivateRoute";
import UserManagement from "./pages/UserManagement";
import StatusManagement from "./pages/StatusManagement";
import PriorityManagement from "./pages/PriorityManagement";
const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/",
        element: <Login />,
    },
    {
        path: "/dashboard",
        element: (
            <PrivateRoute>
                <Dashboard />
            </PrivateRoute>
        ),
    },
    {
        path: "/tickets",
        element: (
            <PrivateRoute>
                <TicketList />
            </PrivateRoute>
        ),
    },
    {
        path: "/tickets/new",
        element: (
            <PrivateRoute>
                <CreateTicket />
            </PrivateRoute>
        ),
    },
    {
        path: "/tickets/:id",
        element: (
            <PrivateRoute>
                <TicketDetails />
            </PrivateRoute>
        ),
    },
    {
        path: "/users",
        element: (
            <PrivateRoute>
                <UserManagement />
            </PrivateRoute>
        ),
    },
    {
        path: "/statuses",
        element: (
            <PrivateRoute>
                <StatusManagement />
            </PrivateRoute>
        ),
    },
    {
        path: "/priorities",
        element: (
            <PrivateRoute>
                <PriorityManagement />
            </PrivateRoute>
        ),
    },
    {
        path: "*",
        element: (
            <NotFound />
        ),
    },
])
export default router
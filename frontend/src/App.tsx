
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import SiteLayout from "./components/SiteLayout";
import CreateEvent from "./pages/CreateEvent";
import CreatorEvents from "./pages/CreatorEvents";
import EditEvent from "./pages/EditEvent";
import EventDetails from "./pages/EventDetails";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PaymentCallback from "./pages/PaymentCallback";
import MyTicketsPage from "./pages/eventee/MyTicketsPage";
import EventeeDashboard from "./pages/eventee/EventeeDashboard";
import CreatorDashboardPage from "./pages/creator/CreatorDashboardPage";
import CreatorAnalyticsPage from "./pages/creator/CreatorAnalyticsPage";
import CreatorOrdersPage from "./pages/creator/CreatorOrdersPage";

function CreatorRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, token } = useAuth();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "creator") {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function EventeeRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, token } = useAuth();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "eventee") {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/events/:id" element={<EventDetails />} />

        <Route
          path="/eventee/dashboard"
          element={
            <EventeeRoute>
              <EventeeDashboard />
            </EventeeRoute>
          }
        />

        <Route
          path="/eventee/tickets"
          element={
            <EventeeRoute>
              <MyTicketsPage />
            </EventeeRoute>
          }
        />

        <Route path="/creator/events" element={<CreatorEvents />} />
        <Route path="/creator/events/new" element={<CreateEvent />} />
        <Route path="/creator/events/:id/edit" element={<EditEvent />} />

        <Route path="*" element={<Home />} />
      </Route>

      <Route
        path="/creator/dashboard"
        element={
          <CreatorRoute>
            <CreatorDashboardPage />
          </CreatorRoute>
        }
      />

      <Route
        path="/creator/analytics"
        element={
          <CreatorRoute>
            <CreatorAnalyticsPage />
          </CreatorRoute>
        }
      />

      <Route
        path="/creator/orders"
        element={
          <CreatorRoute>
            <CreatorOrdersPage />
          </CreatorRoute>
        }
      />

      <Route path="/payment/callback" element={<PaymentCallback />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;

import { Route, Routes } from "react-router-dom"
import SiteLayout from "./components/SiteLayout"
import CreateEvent from "./pages/CreateEvent"
import CreatorEvents from "./pages/CreatorEvents"
import EditEvent from "./pages/EditEvent"
import EventDetails from "./pages/EventDetails"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/creator/events" element={<CreatorEvents />} />
        <Route path="/creator/events/new" element={<CreateEvent />} />
        <Route path="/creator/events/:id/edit" element={<EditEvent />} />
        <Route path="*" element={<Home />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  )
}

export default App
import { Link } from "react-router-dom"
import { categories, mainCities } from "../constants/discovery"
import { discoverPath } from "../utils/events"
import "../styles/footer.css"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-columns">
          <div>
            <h2>Use Eventful</h2>
            <ul>
              <li><Link to="/events">Find events</Link></li>
              <li><Link to="/login">Sign in</Link></li>
              <li><Link to="/register">Create an account</Link></li>
              <li><Link to="/eventee/tickets">My tickets</Link></li>
            </ul>
          </div>

          <div>
            <h2>Plan events</h2>
            <ul>
              <li><Link to="/creator/events/new">Create an event</Link></li>
              <li><Link to="/creator/events">Manage my events</Link></li>
              <li><Link to="/creator/dashboard">Creator dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h2>Find events</h2>
            <ul>
              {mainCities.map((city) => (
                <li key={city}>
                  <Link to={discoverPath({ city })}>Events in {city}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Browse by category</h2>
            <ul>
              {categories.map((category) => (
                <li key={category.name}>
                  <Link to={discoverPath({ category: category.name })}>
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Eventful</span>
          <span>Event discovery and ticketing in Nigeria</span>
        </div>
      </div>
    </footer>
  )
}

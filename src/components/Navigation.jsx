import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { SERVICES } from "../data/siteData";

export function Navigation() {
  const { pathname } = useLocation();

  const closeDropdown = (e) => {
    e.currentTarget.closest("details")?.removeAttribute("open");
  };

  return (
    <nav className="desktop-nav" aria-label="Main navigation">
      <Link
        to="/"
        className="nav-link"
        data-status={pathname === "/" ? "active" : undefined}
      >
        Home
      </Link>
      <Link
        to="/about"
        className="nav-link"
        data-status={pathname === "/about" ? "active" : undefined}
      >
        About
      </Link>
      <details className="services-menu">
        <summary className="nav-link">
          Services <ChevronDown size={13} />
        </summary>
        <div className="services-dropdown">
          <Link to="/services" onClick={closeDropdown}>
            All Services
          </Link>
          {SERVICES.map((service) => (
            <Link key={service.path} to={service.path} onClick={closeDropdown}>
              {service.name}
            </Link>
          ))}
        </div>
      </details>
      <Link
        to="/service-areas"
        className="nav-link"
        data-status={pathname === "/service-areas" ? "active" : undefined}
      >
        Service Areas
      </Link>
      <Link
        to="/contact"
        className="nav-link"
        data-status={pathname === "/contact" ? "active" : undefined}
      >
        Contact
      </Link>
    </nav>
  );
}

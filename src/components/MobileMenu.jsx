import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { Button } from "./Button";
import { PHONE_DISPLAY, PHONE_HREF, SERVICES } from "../data/siteData";

export function MobileMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <nav className="site-width mobile-nav" aria-label="Mobile navigation">
      <Link to="/" onClick={onClose}>
        Home
      </Link>
      <Link to="/about" onClick={onClose}>
        About
      </Link>
      <Link to="/services" onClick={onClose}>
        Services
      </Link>
      {SERVICES.map((service) => (
        <Link
          key={service.path}
          to={service.path}
          className="text-sm text-muted-foreground"
          onClick={onClose}
        >
          {service.name}
        </Link>
      ))}
      <Link to="/service-areas" onClick={onClose}>
        Service Areas
      </Link>
      <Link to="/contact" onClick={onClose}>
        Contact
      </Link>
      <Button asChild>
        <a href={PHONE_HREF}>
          <Phone />
          Call {PHONE_DISPLAY}
        </a>
      </Button>
    </nav>
  );
}

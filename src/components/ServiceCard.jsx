import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "../data/siteData";

export function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <article className="service-card">
      <span className="service-icon">
        <Icon size={23} strokeWidth={1.5} />
      </span>
      <h3>{service.name}</h3>
      <p>{service.summary}</p>
      <Link
        to={service.path}
        className="text-link"
        aria-label={`Learn about ${service.name}`}
      >
        Explore care <ArrowRight size={15} />
      </Link>
    </article>
  );
}

export function ServiceGrid() {
  return (
    <div className="service-grid">
      {SERVICES.map((service) => (
        <ServiceCard key={service.path} service={service} />
      ))}
    </div>
  );
}

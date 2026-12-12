import { Link } from "react-router-dom";
import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import { Button } from "./Button";
import { OFFICES, PHONE_DISPLAY, PHONE_HREF } from "../data/siteData";

export function HeroActions({ label = "Ask About Care" }) {
  return (
    <div className="hero-actions">
      <Button asChild size="lg">
        <a href={PHONE_HREF}>
          <Phone />
          Call {PHONE_DISPLAY}
        </a>
      </Button>
      <Button asChild variant="outline" size="lg">
        <Link to="/contact">
          {label}
          <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}

export function PageIntro({ eyebrow, title, children }) {
  return (
    <section className="page-intro">
      <div className="site-width">
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </section>
  );
}

export function ContactBand() {
  return (
    <section className="contact-band">
      <div className="site-width contact-band-inner">
        <div>
          <div className="eyebrow">Start a conversation</div>
          <h2>Tell us what would help at home.</h2>
          <p>4012 Williamsburg Court, Fairfax, VA 22032</p>
        </div>
        <div className="flex flex-col items-start gap-3">
          <a
            href={PHONE_HREF}
            className="flex items-center gap-3 text-2xl font-display"
          >
            <Phone size={21} />
            {PHONE_DISPLAY}
          </a>
          <Link
            to="/contact"
            className="flex items-center gap-2 text-sm underline underline-offset-4"
          >
            Ask About Care <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function SupportList({ items }) {
  return (
    <ul className="support-list">
      {items.map((item) => (
        <li key={item}>
          <Check size={17} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function OfficeGrid() {
  return (
    <div className="office-grid">
      {OFFICES.map((office) => (
        <article key={office.name} className="office">
          <h3>{office.name}</h3>
          <p>{office.address}</p>
          {office.phone && (
            <a href={`tel:${office.tel}`}>
              {office.name === "Fairfax" ? "Main: " : ""}
              {office.phone}
            </a>
          )}
          {office.second && (
            <a href="tel:+17034253278">Second: {office.second}</a>
          )}
          {office.fax && (
            <p className="text-muted-foreground">Fax: {office.fax}</p>
          )}
          {office.email && (
            <a href={`mailto:${office.email}`}>{office.email}</a>
          )}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              office.address
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            <MapPin size={15} className="inline" /> Get directions
          </a>
        </article>
      ))}
    </div>
  );
}

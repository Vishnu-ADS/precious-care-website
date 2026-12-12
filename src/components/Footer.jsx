import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Wordmark } from "./Wordmark";
import { EMAIL_ADDRESS, PHONE_DISPLAY, PHONE_HREF } from "../data/siteData";

export function Footer() {
  return (
    <footer>
      <div className="site-width footer-top">
        <div className="footer-brand">
          <Wordmark />
          <p>
            Personalized care. Familiar surroundings.
            <br />
            Support for the day, your way.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/about">About Us</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/service-areas">Service Areas</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
        <div>
          <h3>More from Precious Care</h3>
          <Link to="/careers">Careers</Link>
          <Link to="/training">HHA Training</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
        </div>
        <div>
          <h3>Let’s talk</h3>
          <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>
          <p>
            4012 Williamsburg Court
            <br />
            Fairfax, VA 22032
          </p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=4012%20Williamsburg%20Court%20Fairfax%20VA%2022032"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions <ArrowUpRight className="inline size-3" />
          </a>
        </div>
      </div>
      <div className="site-width footer-bottom">
        <span>
          © {new Date().getFullYear()} Precious Care at Home Services. All
          rights reserved.
        </span>
        <span>Care with respect, integrity, and empathy.</span>
      </div>
    </footer>
  );
}

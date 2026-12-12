import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Wordmark } from "./Wordmark";
import { Navigation } from "./Navigation";
import { MobileMenu } from "./MobileMenu";
import { Button } from "./Button";
import { PHONE_DISPLAY, PHONE_HREF } from "../data/siteData";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a href="#main-content" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <div className="site-width header-inner">
        <Wordmark />
        <Navigation />
        <Button asChild className="header-phone">
          <a href={PHONE_HREF}>
            <Phone size={15} />
            Call {PHONE_DISPLAY}
          </a>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-menu"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}

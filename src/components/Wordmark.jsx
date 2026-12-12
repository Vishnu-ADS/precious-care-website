import { Link } from "react-router-dom";
import { HeartHandshake } from "lucide-react";

export function Wordmark() {
  return (
    <Link
      to="/"
      className="wordmark"
      aria-label="Precious Care at Home Services — home"
    >
      <HeartHandshake className="wordmark-icon" aria-hidden="true" />
      <span>
        <span className="wordmark-main block">Precious Care</span>
        <span className="wordmark-small block">at Home Services</span>
      </span>
    </Link>
  );
}

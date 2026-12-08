import NavLinks from "./NavLinks";
import { nav } from "../../content/nav";

export default function MobileMenu({ active, onClose }) {
  return (
    <div className="mobile-wrap">
      <NavLinks className="mobile-menu" active={active} onNavigate={onClose}>
        <a href={nav.cta.href} className="btn btn-dark" onClick={onClose}>{nav.cta.label}</a>
      </NavLinks>
    </div>
  );
}

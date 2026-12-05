import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="nav-bar">
      <Link className="nav-link" to="/">Accueil</Link>
      <Link className="nav-link" to="/etudiants">Étudiants</Link>
      <Link className="nav-link" to="/contact">Contact</Link>
    </nav>
  );
};
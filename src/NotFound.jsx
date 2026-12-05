import { Link } from "react-router-dom";
import "./Home.css";

function NotFound() {
  return (
    <section className="home">
      <h1>404</h1>
      <h2>Page introuvable</h2>
      <p>Oups! Cette page n'existe pas.</p>
      <Link className="home-cta" to="/">
        Retour à l'accueil
      </Link>
    </section>
  );
}

export default NotFound;
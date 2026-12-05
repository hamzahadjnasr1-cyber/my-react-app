import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { StudentContext } from "./StudentContext";
import defaultImg from "./assets/logo4.png";
import "./DetailEtudiant.css";

function DetailEtudiant() {
  const { id } = useParams();
  const { etudiants } = useContext(StudentContext);

  const etudiant = etudiants.find((item) => String(item.id) === String(id));

  if (!etudiant) {
    return (
      <section className="detail-etudiant">
        <h2>Étudiant introuvable !</h2>
        <p className="detail-empty-msg">Aucun étudiant ne correspond à l'identifiant demandé.</p>
        <Link className="retour-link" to="/etudiants">
          Retour à la liste
        </Link>
      </section>
    );
  }

  return (
    <section className="detail-etudiant">
      <div className="detail-header">
        <h2>Détails de l'étudiant</h2>
        <Link className="retour-link" to="/etudiants">
          Retour à la liste
        </Link>
      </div>

      <div className="detail-content">
        <div className="detail-photo-box">
          <img src={etudiant.image || defaultImg} alt={`Photo de ${etudiant.prn} ${etudiant.nom}`} />
        </div>

        <ul className="detail-infos">
          <li><strong>Nom :</strong> {etudiant.nom}</li>
          <li><strong>Prénom :</strong> {etudiant.prn}</li>
          <li><strong>Email :</strong> {etudiant.em}</li>
          <li><strong>Téléphone :</strong> {etudiant.tel}</li>
          <li><strong>Filière :</strong> {etudiant.sec}</li>
          <li><strong>Année :</strong> {etudiant.ann}</li>
          <li><strong>Groupe :</strong> {etudiant.gr}</li>
          <li><strong>Ville :</strong> {etudiant.ville || "Non renseignée"}</li>
        </ul>
      </div>
    </section>
  );
}

export default DetailEtudiant;
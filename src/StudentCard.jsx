import { useState } from "react";
import { Link } from "react-router-dom";
import Image from "./assets/logo4.png";

function StudentCard(props) {
  const [cv, setcv] = useState(false);

  function masq() {
    setcv(!cv);
  }

  const etudiantData = props.etudiant || {
    id: props.id,
    nom: props.nom,
    prn: props.prn,
    em: props.em,
    tel: props.tel,
    sec: props.sec,
    ann: props.ann,
    gr: props.gr,
    ville: props.ville,
    image: props.image,
  };

  return (
    <div id="d0">
      <div id="d2">
        <h1>FICHE ETUDIANT : 2026-2027</h1>
      </div>
      <img src={props.image || Image} alt={`${props.nom} ${props.prn}`} />
      <div id="d1">
        <ul>
          <li>NOM: {props.nom}</li>
          <li>PRENOM: {props.prn}</li>

          {cv && (
            <>
              <li>EMAIL: {props.em}</li>
              <li>TEL: {props.tel}</li>
            </>
          )}
          <li>FILIRE: {props.sec}</li>
          <li>ANNEE D'ETUDE: {props.ann}</li>
          <li>GROUP: {props.gr}</li>
          <li>VILLE: {props.ville}</li>
        </ul>
      </div>

      <Link className="card-detail-link" to={`/etudiants/${props.id}`}>
        Détails
      </Link>
      <button onClick={masq} id="b2">masquer</button>
      <button onClick={() => props.onSupprimer(props.id)} id="b3">supp</button>
      <button onClick={() => props.onmodifier(etudiantData)}>modifier</button>
    </div>
  );
}

export default StudentCard;
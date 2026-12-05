import { useState, useContext } from "react";
import { StudentContext } from "./StudentContext";
import StudentCard from "./StudentCard";
import StudentForm from "./StudentForm";
import "./Etudiants.css";
function Etudiants() {
  const [recherche, setRecherche] = useState("");
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  const {
    etudiants,
    etudiantAModifier,
    ajouterEtudiant,
    ajouteretdRapide,
    supprimerEtudiant,
    modifierEtudiant,
    enregistrerModification,
  } = useContext(StudentContext);

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    (etudiant.sec || "").toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <section className="etudiants-page">
      <div className="etudiants-toolbar">
        <button
          className="toolbar-btn"
          onClick={() => setAfficherFormulaire((prev) => !prev)}
        >
          {afficherFormulaire ? "Masquer formulaire" : "Ajouter un étudiant"}
        </button>

        <input
          type="text"
          className="search-filiere"
          placeholder="Rechercher par filière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <button className="toolbar-btn" onClick={ajouteretdRapide}>
          ajouter un etd
        </button>
      </div>

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onajouterEtudiant={ajouterEtudiant}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={enregistrerModification}
        />
      )}

      {etudiantsFiltres.map((item) => (
        <StudentCard
          key={item.id}
          id={item.id}
          etudiant={item}
          nom={item.nom}
          prn={item.prn}
          em={item.em}
          tel={item.tel}
          sec={item.sec}
          ann={item.ann}
          gr={item.gr}
          ville={item.ville}
          image={item.image}
          onSupprimer={supprimerEtudiant}
          onmodifier={modifierEtudiant}
        />
      ))}
    </section>
  );
}

export default Etudiants;
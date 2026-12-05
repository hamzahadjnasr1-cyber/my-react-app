import { useState } from "react";
import { StudentContext } from "./StudentContext";
import { initialEtudiants } from "./student";
import defaultImg from "./assets/logo4.png";    

export function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState(initialEtudiants);
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  function ajouterEtudiant(nvetd) {
    const etdav = {
      ...nvetd,
      id: Date.now(),
      image: nvetd.image || defaultImg,
    };
    setEtudiants((prev) => [...prev, etdav]);
  }

  function ajouteretdRapide() {
    const nvetd = {
      id: Date.now(),
      nom: "boubaker",
      prn: "slim",
      em: "slimboibaker@gmail.com",
      tel: "99999999",
      sec: "sc info",
      ann: "2eme",
      gr: "glsi grp2",
      ville: "Mahdia",
      image: defaultImg,
    };
    setEtudiants((prev) => [...prev, nvetd]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((prev) => prev.filter((etd) => etd.id !== id));
  }

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants((prev) =>
      prev.map((etudiant) =>
        etudiant.id === etudiantAModifier.id
          ? { ...etudiant, ...etudiantModifie, id: etudiant.id }
          : etudiant
      )
    );
    setEtudiantAModifier(null);
  }

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        setEtudiants,
        etudiantAModifier,
        setEtudiantAModifier,
        ajouterEtudiant,
        ajouteretdRapide,
        supprimerEtudiant,
        modifierEtudiant,
        enregistrerModification,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}
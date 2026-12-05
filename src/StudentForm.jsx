import { useState, useEffect } from "react";
import "./StudentForm.css";

function Form({ onajouterEtudiant, etudiantAModifier, onModifierEtudiant }) {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [tel, setTelephone] = useState("");
  const [filiere, setFiliere] = useState("");
  const [anneeEtude, setAnneeEtude] = useState("");
  const [groupe, setGroupe] = useState("");
  const [ville, setVille] = useState("");
  const [erreurs, setErreurs] = useState({});

  useEffect(() => {
    if (etudiantAModifier) {
      setNom(etudiantAModifier.nom || "");
      setPrenom(etudiantAModifier.prn || "");
      setEmail(etudiantAModifier.em || "");
      setTelephone(etudiantAModifier.tel || "");
      setFiliere(etudiantAModifier.sec || "");
      setAnneeEtude(etudiantAModifier.ann || "");
      setGroupe(etudiantAModifier.gr || "");
      setVille(etudiantAModifier.ville || "");
    } else {
      setNom("");
      setPrenom("");
      setEmail("");
      setTelephone("");
      setFiliere("");
      setAnneeEtude("");
      setGroupe("");
      setVille("");
    }
  }, [etudiantAModifier]);

  function validerFormulaire() {
    const nouvellesErreurs = {};
    if (!nom.trim()) nouvellesErreurs.nom = "Le nom est obligatoire.";
    if (!prenom.trim()) nouvellesErreurs.prenom = "Le prénom est obligatoire.";
    if (!email.trim()) {
      nouvellesErreurs.email = "L'email est obligatoire.";
    } else if (!email.includes("@")) {
      nouvellesErreurs.email = "L'email doit être valide.";
    }
    if (!tel.trim()) nouvellesErreurs.tel = "Le téléphone est obligatoire.";

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  }

  function handlesubmit(e) {
    e.preventDefault();
    if (!validerFormulaire()) return;

    const nvetd = {
      nom,
      prn: prenom,
      em: email,
      tel,
      sec: filiere,
      ann: anneeEtude,
      gr: groupe,
      ville,
    };

    if (etudiantAModifier) {
      onModifierEtudiant({
        ...etudiantAModifier,
        ...nvetd,
      });
    } else {
      onajouterEtudiant(nvetd);
    }

    setNom("");
    setPrenom("");
    setEmail("");
    setTelephone("");
    setFiliere("");
    setAnneeEtude("");
    setGroupe("");
    setVille("");
  }

  return (
    <form onSubmit={handlesubmit} className="student-form">
      <fieldset>
        <legend>Formulaire</legend>
        <table>
          <tbody>
            <tr>
              <td><label>NOM</label></td>
              <td>
                <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} required />
                {erreurs.nom && <p className="error-msg">{erreurs.nom}</p>}
              </td>
            </tr>
            <tr>
              <td><label>PRENOM</label></td>
              <td>
                <input type="text" value={prenom} onChange={(e) => setPrenom(e.target.value)} required />
                {erreurs.prenom && <p className="error-msg">{erreurs.prenom}</p>}
              </td>
            </tr>
            <tr>
              <td><label>EMAIL</label></td>
              <td>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                {erreurs.email && <p className="error-msg">{erreurs.email}</p>}
              </td>
            </tr>
            <tr>
              <td><label>TEL</label></td>
              <td>
                <input type="tel" value={tel} onChange={(e) => setTelephone(e.target.value)} required />
                {erreurs.tel && <p className="error-msg">{erreurs.tel}</p>}
              </td>
            </tr>
            <tr>
              <td><label>FILIRE</label></td>
              <td>
                <input type="text" value={filiere} onChange={(e) => setFiliere(e.target.value)} required />
              </td>
            </tr>
            <tr>
              <td><label>ANNEE D'ETUDE</label></td>
              <td>
                <input type="text" value={anneeEtude} onChange={(e) => setAnneeEtude(e.target.value)} required />
              </td>
            </tr>
            <tr>
              <td><label>GROUP</label></td>
              <td>
                <input type="text" value={groupe} onChange={(e) => setGroupe(e.target.value)} required />
              </td>
            </tr>
            <tr>
              <td><label>VILLE</label></td>
              <td>
                <input type="text" value={ville} onChange={(e) => setVille(e.target.value)} required />
              </td>
            </tr>
            <tr>
              <td>
                <input
                  type="submit"
                  id="sub"
                  value={etudiantAModifier ? "Modifier" : "Ajouter"}
                />
              </td>
            </tr>
          </tbody>
        </table>
      </fieldset>
    </form>
  );
}

export default Form;
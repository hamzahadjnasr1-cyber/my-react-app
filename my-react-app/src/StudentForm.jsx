import { useState } from "react";
import "./StudentForm.css"

function Form({onajouterEtudiant, etudiantAModifier,onModifierEtudiant})
{
    const [nom, setNom] = useState(etudiantAModifier?.nom || "");
    const [prenom, setPrenom] = useState(etudiantAModifier?.prn || "");
    const [email, setEmail] = useState(etudiantAModifier?.em || "");
    const [tel, setTelephone] = useState(etudiantAModifier?.tel || "");
    const [filiere, setFiliere] = useState(etudiantAModifier?.sec || "");
    const [anneeEtude, setAnneeEtude] = useState(etudiantAModifier?.ann || "");
    const [groupe, setGroupe] = useState(etudiantAModifier?.gr || "");
    const [ville, setVille] = useState(etudiantAModifier?.ville || "");

    const [erreurs, setErreurs]=useState({});

    function validerFormulaire() {
        const nouvellesErreurs = {};

        if (!nom.trim()) {
            nouvellesErreurs.nom = "Le nom est obligatoire.";
        }

        if (!prenom.trim()) {
            nouvellesErreurs.prenom = "Le prénom est obligatoire.";
        }

        if (!email.trim()) {
            nouvellesErreurs.email = "L'email est obligatoire.";
        } else if (!email.includes("@")) {
            nouvellesErreurs.email = "L'email doit être valide.";
        }

        if (!tel.trim()) {
            nouvellesErreurs.tel = "Le téléphone est obligatoire.";
        }

        setErreurs(nouvellesErreurs);
        return Object.keys(nouvellesErreurs).length === 0;
    }





    function handlesubmit(e){
        e.preventDefault();
        if (!validerFormulaire())
        {
            return;
        }

        const nvetd={
            nom: nom,
            prn: prenom,
            em: email,
            tel: tel,
            sec: filiere,
            ann: anneeEtude,
            gr: groupe,
            ville: ville,
        };
        if (etudiantAModifier){
            onModifierEtudiant({
                ...etudiantAModifier,
                ...nvetd,
            }

            );
        }

        else{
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



    return(
        <>
        {/*<h2>{etudiantAModifier ? "modifier letudiant" : "ajouter un etudiant"}</h2>*/}
            <form onSubmit={handlesubmit} className="student-form" >
                <fieldset>
                    <legend>Formulaire</legend>
                        <table>
                            <tbody>
                                <tr>
                                    <td>
                                        <label htmlFor="">NOM</label>
                                    </td>
                                        <td><input type="text" value={nom} onChange={(e)=>setNom(e.target.value)} required />  {erreurs.nom && <p className="error-msg">{erreurs.nom}</p>}  </td>
                                    
                                </tr>
                                <tr>
                                    <td>
                                        <label htmlFor="">PRENOM</label>
                                    </td>
                                        <td><input type="text" value={prenom} onChange={(e)=>setPrenom(e.target.value)} required/>{erreurs.prenom && <p className="error-msg">{erreurs.prenom}</p>}</td>
                                    
                                </tr>
                                <tr>
                                    <td>
                                        <label htmlFor="">EMAIL</label>
                                    </td>
                                        <td><input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}required/>{erreurs.email && <p className="error-msg">{erreurs.email}</p>}</td>
                                    
                                </tr>
                                <tr>
                                    <td>
                                        <label htmlFor="">TEL</label>
                                    </td>
                                        <td><input type="tel"  value={tel} onChange={(e)=>setTelephone(e.target.value)} required  />{erreurs.tel && <p className="error-msg">{erreurs.tel}</p>}</td>
                                    
                                </tr>
                                <tr>
                                    <td>
                                        <label htmlFor="">FILIRE</label>
                                    </td>
                                        <td><input type="text"  value={filiere} onChange={(e)=>setFiliere(e.target.value)} required />{erreurs.filiere && <p className="error-msg">{erreurs.filiere}</p>}</td>
                                    
                                </tr>
                                <tr>
                                    <td>
                                        <label htmlFor="">ANNEE D'ETUDE</label>
                                    </td>
                                        <td><input type="text"  value={anneeEtude} onChange={(e)=>setAnneeEtude(e.target.value)} required />{erreurs.anneeEtude && <p className="error-msg">{erreurs.anneeEtude}</p>}</td>
                                    
                                </tr>
                                <tr>
                                    <td>
                                        <label htmlFor="">GROUP</label>
                                    </td>
                                        <td><input type="text"  value={groupe} onChange={(e)=>setGroupe(e.target.value)} required />{erreurs.groupe && <p className="error-msg">{erreurs.groupe}</p>}</td>
                                    
                                </tr>
                                <tr>
                                    <td>
                                        <label htmlFor="">VILLE</label>
                                    </td>
                                        <td><input type="text"  value={ville} onChange={(e)=>setVille(e.target.value)} required  />{erreurs.ville && <p className="error-msg">{erreurs.ville}</p>}</td>
                                    
                                </tr>
                                <tr>
                                    <td><input type="submit" id="sub" value="ajouter"  />{/*{etudiantAModifier ? "Modifier" : "Ajouter"}*/}</td>
                                    
                                </tr>
                            </tbody>
                                


                        </table>
                    </fieldset>
            </form>
        </>



    );




}
export default Form

import { useState } from "react";
import Image from "./assets/logo4.png"
function StudentCard(props)
{
    const [cv,setcv]=useState(false)
    function masq ()
    {
        setcv(!cv)
    }
    return(
         <div id="d0">
          <div id="d2"><h1>FICHE ETUDIANT : 2026-2027</h1></div>
          <img src={Image} alt="" />
          <div id="d1">
            <ul>
                <li>NOM: {props.nom}</li>
                <li>PRENOM: {props.prn}</li>

                {cv&&(
                    <>
                    <li>EMAIL: {props.em}</li>
                    <li>TEL: {props.tel}</li>
                    </>
                )}
                <li>FILIRE: {props.sec}</li>
                <li>ANNEE D'ETUDE: {props.ann}</li>
                <li>GROUP: {props.gr}</li>
                <li>VILLE:{props.ville}</li>
            </ul>
            


          </div> 
          
          
          <button onClick={masq} id="b2" >masquer</button>
          <button onClick={()=>props.onSupprimer(props.id)} id="b3">supp</button>
          <button onClick={()=>props.onmodifier(props.etudiant)} >modifier</button>
          
        
          
        </div>
    );
}
export default StudentCard
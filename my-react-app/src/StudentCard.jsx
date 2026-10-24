import Image from "./assets/logo4.png"
function StudentCard(props)
{
    return(
         <div id="d0">
          <div id="d2"><h1>FICHE ETUDIANT : 2026-2027</h1></div>
          <img src={Image} alt="" />
          <div id="d1">
            <ul>
                <li>NOM: {props.nom}</li>
                <li>PRENOM: {props.prn}</li>
                <li>EMAIL: {props.em}</li>
                <li>TEL: {props.tel}</li>
                <li>FILIRE: {props.sec}</li>
                <li>ANNEE D'ETUDE: {props.ann}</li>
                <li>GROUP: {props.gr}</li>
                <li>VILLE:MAHDIA</li>
            </ul>
            


          </div> 
          
          <button>connecter</button>
          
        
          
        </div>
    );
}
export default StudentCard
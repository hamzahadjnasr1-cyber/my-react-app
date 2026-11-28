import { useState } from 'react'
import StudentCard from "./StudentCard.jsx"
import { Counter } from './counter.jsx'
import StudentForm from './StudentForm.jsx'




function App() {
  
  const [etd,setetd]  =useState([
  {
  id:"1",
  nom:"HAMZA",
  prn:"HADJ NASR",
  em:"hamzahajnasr@gmail.com",
  tel:"2098354",
  sec:"science info :glsi",
  ann:"2eme annee",
  gr:"glsib grp1",
  },

{
  id:"2",
 nom:"HAMZA",
  prn:"HADJ NASR",
  em:"hamzahajnasr@gmail.com",
  tel:"2098354",
  sec:"science info :glsi",
  ann:"2eme annee",
  gr:"glsib grp1",
},

{
  id:"3",
  nom:"HAMZA",
  prn:"HADJ NASR",
  em:"hamzahajnasr@gmail.com",
  tel:"2098354",
  sec:"science info :glsi",
  ann:"2eme annee",
  gr:"glsib grp1",

},


]
)


const [etudiantAModifier,setetudiantAModifier]= useState(null);

function modifierEtudiant(etudiant)
{
  setetudiantAModifier(etudiant);
}


function enregistrerModification(etudiantModifie)
{
  setetd((etd) =>
    etd.map((etudiant) =>
      etudiant.id=== etudiantAModifier.id
        ?{...etudiantModifie, id: etudiant.id}
        : etudiant


    ),
  );
  setetudiantAModifier(null);
}



  function ajouteretd()
  {
      const nvetd={
        id: Date.now(),
        nom:"boubaker",
        prn:"slim",
        em:"slimboibaker",
        tel:"99999999",
        sec:"sc info",
        ann:"2eme",
        gr:"glsi grp2",
    
    };
    setetd([...etd,nvetd]);
  }

  function supp(id)
  {
    setetd((etd)  => etd.filter((etd) => etd.id!==id)
    )
  }

  function modifier(id)
  {
    const nvprenom=prompt("saisir le nv prenom:");
    if(
      nvprenom !== null && nvprenom.trim() !== ""
    ){
      setetd((etd)=>etd.map(
        (etd)=>
          etd.id===id
            ?{
              ...etd,
              prn:nvprenom.trim(),
            }
            :etd,

      ),

      );
    }
  }


  function ajouterEtudiant(nvetd)
  {
    const etdav={
      ...nvetd,
      id:Date.now(),
    };
    setetd((etd)=>[...etd,etdav]);
  }




  
   


  return (
    <div>
      
      {etd.map((item,id)=>(
      <StudentCard
        key={id}
        id={item.id}
        nom={item.nom}
        prn={item.prn}
        em={item.em}
        tel={item.tel}
        sec={item.sec}
        ann={item.ann}
        gr={item.gr}
        ville={item.ville}
        onSupprimer={supp}
        onmodifier={modifierEtudiant}
        
          
      
      
      
      />
      
      ))}

    <StudentForm
      key={etudiantAModifier ? etudiantAModifier.id :"nouveau"}
      onajouterEtudiant={ajouterEtudiant}
      etudiantAModifier={etudiantAModifier}
      onModifierEtudiant={enregistrerModification}
    
    
    
    
    />
    <Counter/> 
    
    
    <div  id="d3">
        <button onClick={ajouteretd}>ajouter un etd</button>
    </div> 
    
    </div>
    
    


  );
}

export default App

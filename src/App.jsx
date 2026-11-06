import { useState } from 'react'
import StudentCard from "./StudentCard.jsx"
import { Counter } from './counter.jsx';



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
        onSupprimer={supp}
          
      
      
      
      />
      ))}

    <Counter/> 
    <div  id="d3">
        <button onClick={ajouteretd}>ajouter un etd</button>
    </div> 
    </div>


  );
}

export default App

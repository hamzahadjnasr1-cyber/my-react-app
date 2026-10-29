import { useState } from 'react'
import StudentCard from "./StudentCard.jsx"
import { Counter } from './counter.jsx';
const etd=[
  {
  nom:"HAMZA",
  prn:"HADJ NASR",
  em:"hamzahajnasr@gmail.com",
  tel:"2098354",
  sec:"science info :glsi",
  ann:"2eme annee",
  gr:"glsib grp1",
  },

{
 nom:"HAMZA",
  prn:"HADJ NASR",
  em:"hamzahajnasr@gmail.com",
  tel:"2098354",
  sec:"science info :glsi",
  ann:"2eme annee",
  gr:"glsib grp1",
},

{
 nom:"HAMZA",
  prn:"HADJ NASR",
  em:"hamzahajnasr@gmail.com",
  tel:"2098354",
  sec:"science info :glsi",
  ann:"2eme annee",
  gr:"glsib grp1",

}

]

function App() {
  

  return (
    <div>
      {etd.map((etd)=>(
      <StudentCard
        nom={etd.nom}
        prn={etd.prn}
        em={etd.em}
        tel={etd.tel}
        sec={etd.sec}
        ann={etd.ann}
        gr={etd.gr}
          
      
      
      
      />
      ))}

    <Counter/>  
    </div>


  );
}

export default App

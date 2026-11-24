 export default function App(){

 return(
  <>
  <Header></Header>
  <StudentList></StudentList>
  <Footer></Footer>
  </>
 )
 function StudentCards(){
  return(
    <>
    <p>Név: Tóth Botond</p>
    <p>Szakma: Ács</p>
    <p>Kedvenc Nyelv: Arab</p>
    </>  
  )
}
function StudentList(){
  return(
    <>
    <StudentCards></StudentCards>
    <StudentCards></StudentCards>
    <StudentCards></StudentCards>
    </>
  )
}


 function Header(){
  return(
    <>
    <h5>Tanulói kurzuskatalógus és egy vízszintes elválasztó vonal</h5>
    </>
  )
}
function Footer(){
  return(
    <>
    <h5>2026 Frontend</h5>
    </>
  )
}
}


















/* export default function udvozlet(){
  return(
    <>
    <h1>Üdv React!</h1>
    <h2>Ez a Javascriptből került az oldalra</h2>
    </>
  )
    
  
  
} */





/* export default function StudentCards(){
  return(
    <>
    <h1>Név: Tóth Gergő</h1>
    <h1>Évfolyam: 13.D</h1>
    <h1>Kedvenc Programozási nyelv: Python</h1>
    <h1>hobbi: alvás</h1>
    </>
  )
} */

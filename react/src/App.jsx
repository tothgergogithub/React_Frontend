import Student from './components/Student'
import Admin from './Admin'
import AgeCheck from './AgeCheck'
import Login from './Login'
import StudentCards from './components/StudentCard'
export default function App(){
  return(
    <>
    <Student present = {false} name={"Kiss Péter"}/>

    <Student present = {true} name={"Kiss Péter"}></Student>
    
    <AgeCheck props = {20}></AgeCheck>
    
    <Login LoggedIn={false}></Login>
    <StudentCard  ></StudentCard>
    
    </>
  )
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

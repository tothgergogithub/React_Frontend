import Product from "./components/product"
import "./App.css"

export default function App(){
  return(
    <>
    <div className="student">
    <Product name="Gép" prize="30000Ft" description="Jó gép"></Product>
    </div>
    <div className="student2">
    <Product name="Dávid Szobor" prize="100 000 000Ft" description="Gyönyörű" className="student"></Product>
    </div>
    <div className="student3">
    <Product name="TV" prize="500 000 000Ft" description="Nézhető Tv-t" className="student"></Product>
    </div>
    
    
    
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

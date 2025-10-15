import Steps from "./components/Steps"
import NavBar from "./components/NavBar"
import Accordion from "./components/Accordion"
import TipCalculator from "./components/TipCalculator"
import { useState } from "react"
import TextExpander from "./components/TextExpander"
import Currency from "./components/Currency"
import BankAccount from "./components/BankAccount"

function App() {

  const longText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. ".repeat(30);

  const [view, setView] = useState(0)

  const viewClick = (id) => setView(id)

  return(
    <div className="container">
      <NavBar onViewClick={viewClick}/>
      {view === 0 && <Steps/>}
      {view === 1 && <Accordion />}
      {view === 2 && <TipCalculator />}
      {view === 3 && <TextExpander isCollapsed={false} buttonInLine={true} buttonColor="blue">{longText}</TextExpander>}
      {view === 4 && <Currency />}
      {view === 5 && <BankAccount />}
    </div>
    
  )
}

export default App

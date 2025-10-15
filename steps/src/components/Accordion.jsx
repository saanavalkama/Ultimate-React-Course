import accordionData from "../../accordion_data" 
import Panel from "./Panel"
import { useState } from "react"

export default function Accordion(){

  const [activeID, setActiveID] = useState(null)

  function togglePanel(id){
    console.log(`clicked ${id}`)
    activeID === id ? setActiveID(null) : setActiveID(id)
  }

  return(
    <div>
      {accordionData.map((ele,indx) =>
        <Panel 
          key={indx}
          title={ele.title}
          description={ele.description}
          number={indx+1}
          id={indx}
          onTogglePanel = {togglePanel}
          activeID = {activeID}
        />)}
    </div>
  )
}
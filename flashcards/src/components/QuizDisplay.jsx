import Flashcard from "./Flashcard";
import { useState } from "react";

export default function QuizDisplay({data}){

  const [activeID, setActiveID] = useState(null)


  return(
    <div>
      <div className="quiz-display">
          {data.map(d =>
              <Flashcard 
                key={d.id} 
                cardData={d} 
                activeID = {activeID}
                setActiveID={setActiveID}
              />)}  
        </div>
      </div>
    )
}